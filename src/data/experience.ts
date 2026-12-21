export interface Role {
  title: string;
  company: string;
  start: string;
  end: string; // use 'Now' for a current role
  summary: string; // one line of scope + one headline result
  caseStudy?: string; // optional link to a case study on this site
}

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    company: 'Intuit Mailchimp',
    start: '2024',
    end: '2026',
    summary:
      'Owned frontend for email, SMS and WhatsApp reporting on a platform with 2.4M monthly users. Rebuilt SMS reporting views for near-real-time (<5 min) metrics; led 3 engineers on WhatsApp reporting.',
    caseStudy: '/work/mailchimp-audience-analytics/',
  },
  {
    title: 'Senior Consultant',
    company: 'Cognizant (Nationwide Insurance)',
    start: '2021',
    end: '2024',
    summary:
      'Led React and TypeScript builds of an enterprise search app and an employee hub for 30K+ employees, with Azure SSO.',
  },
  {
    title: 'Senior Consultant',
    company: 'CapTech Consulting',
    start: '2020',
    end: '2021',
    summary:
      "Overhauled a Fortune 100 insurer's legacy Angular portal and improved page load times on a B2B e-commerce site by 15%.",
  },
];

// Shown as one compact line under the main list. Full detail lives in the résumé.
export const earlier = {
  years: '2018–2020',
  text: 'Frontend engineer at Buckle (insurtech startup), LivePerson and Client Command: customer portals, real-time chat and D3.js visualizations.',
};

export const toolkit = [
  { group: 'Core', items: ['TypeScript', 'React', 'GraphQL', 'Highcharts & D3.js', 'Playwright & Jest'] },
  {
    group: 'Platform',
    items: ['JWT / Azure SSO', 'Storybook', 'CI/CD & Docker', 'Splunk & RUM'],
  },
  {
    group: 'Practice',
    items: ['Data visualization', 'Design systems', 'Accessibility (WCAG)', 'Web performance'],
  },
];
