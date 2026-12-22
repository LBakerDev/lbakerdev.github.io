/**
 * A thin layer over GoatCounter (cookie-free) for engagement events.
 *
 * Every event is sent at most once per page view, so each count in the dashboard
 * reads as "page views where someone did X". Events show up in GoatCounter's
 * Pages list next to the normal paths, with the readable title shown here.
 *
 * Self-exclusion is GoatCounter's own: ignored IPs (Settings → Tracking), or
 * londonbaker.dev/#toggle-goatcounter once per browser. Both also stop these events.
 */

type CountOptions = { path: string; title?: string; event?: boolean };

declare global {
  interface Window {
    goatcounter?: { count?: (options: CountOptions) => void };
  }
}

const sent = new Set<string>();
const queue: CountOptions[] = [];
let retrying = false;

const flush = () => {
  const count = window.goatcounter?.count;
  if (!count) return false;
  while (queue.length) count(queue.shift()!);
  return true;
};

/** Send an event once per page view. Safe to call before count.js has loaded. */
export function trackOnce(path: string, title = path) {
  if (sent.has(path)) return;
  sent.add(path);
  queue.push({ path, title, event: true });
  if (flush() || retrying) return;

  // count.js loads async. Retry for ~10s, then give up quietly (blocked or offline).
  retrying = true;
  let tries = 0;
  const timer = window.setInterval(() => {
    if (flush() || ++tries >= 20) {
      window.clearInterval(timer);
      retrying = false;
    }
  }, 500);
}

/**
 * Home page: one event per section the visitor actually scrolls to, giving a rough
 * drop-off funnel (case studies → experience → about → contact).
 */
export function trackSectionsReached(sections: Record<string, string>) {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = (entry.target as HTMLElement).id;
        trackOnce(`section-${id}`, `Reached section: ${sections[id] ?? id}`);
        observer.unobserve(entry.target);
      });
    },
    // Counts once the section's top has come into the upper 60% of the screen.
    { rootMargin: '0px 0px -40% 0px' },
  );
  Object.keys(sections).forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/** Case studies: events at halfway and at the end of the write-up. */
export function trackReadDepth(slug: string, prose: HTMLElement) {
  let frame = 0;
  const check = () => {
    frame = 0;
    const rect = prose.getBoundingClientRect();
    const seen = (window.innerHeight - rect.top) / Math.max(rect.height, 1);
    if (seen >= 0.5) trackOnce(`read-50-${slug}`, `Read half: ${slug}`);
    if (seen >= 1) {
      trackOnce(`read-100-${slug}`, `Read to the end: ${slug}`);
      window.removeEventListener('scroll', onScroll);
    }
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(check);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  check();
}
