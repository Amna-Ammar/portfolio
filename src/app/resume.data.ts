/** All page content lives here. Edit this file to update the site. */
export const PROFILE = {
  name: 'Amna Ammar',
  title: 'Senior Full Stack Software Engineer',
  stack: '.NET · Angular · Azure',
  place: 'Sousse, Tunisia',
  email: 'amna.ammarr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amna-ammar-38028614b/',
  cv: 'Amna_Ammar_Resume_EN.pdf',
};

/** Order matters: it matches the 3D stations in scene.ts and the trace bar. */
export const HOPS = [
  { id: 'top', label: 'Request' },
  { id: 'about', label: 'About' },
  { id: 'frontend', label: 'Angular' },
  { id: 'backend', label: '.NET' },
  { id: 'data', label: 'SQL' },
  { id: 'cloud', label: 'Azure' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: '200 OK' },
];

export const LAYERS = [
  {
    id: 'frontend', route: 'ui.render()', heading: 'Modular Angular front ends',
    text: 'Responsive interfaces in Angular 8–13 and TypeScript, with RxJS and NGXS for state.',
    tags: ['Angular 8–13', 'React.js', 'TypeScript', 'JavaScript', 'RxJS', 'NGXS', 'HTML5', 'CSS3', 'Bootstrap', 'Kendo UI'],
  },
  {
    id: 'backend', route: 'POST /api/claims', heading: 'REST APIs in .NET',
    text: 'ASP.NET Core services shaped with Domain-Driven Design, layered architecture and SOLID.',
    tags: ['C#', '.NET 6', '.NET Core', 'ASP.NET Core Web API', 'EF Core', 'LINQ', 'Microservices', 'DDD', 'Repository pattern', 'MVC'],
  },
  {
    id: 'data', route: 'SELECT fast FROM queries', heading: 'Data that answers quickly',
    text: 'API and query optimization, caching and faster response handling on SQL Server.',
    tags: ['SQL Server', 'Entity Framework', 'Code First', 'Caching', 'Query optimization'],
  },
  {
    id: 'cloud', route: 'az deploy --secure', heading: 'Shipped and secured on Azure',
    text: 'Build and release pipelines, messaging integrations and identity, through to production support.',
    tags: ['Azure DevOps', 'CI/CD', 'App Services', 'Key Vault', 'Logic Apps', 'Service Bus', 'Azure AD B2C', 'JWT', 'OAuth 2.0', 'OpenID Connect', 'SOAP', 'SendGrid', 'Twilio', 'xUnit', 'Postman', 'Git', 'Jira'],
  },
];

export const JOBS = [
  { when: 'Jul 2025 – Dec 2026', role: 'Full Stack Developer (.NET / Angular)', org: 'CED Tunisia', what: 'Insurance and claims-management platform used by hundreds of users: .NET 6 APIs, Angular 13 modules, Logic Apps and Service Bus integrations.' },
  { when: 'Sep 2023 – Dec 2024', role: 'Software Developer', org: 'Zahran Operation & Maintenance, King Abdullah Sports City (Saudi Arabia)', what: 'Maintained and enhanced a seat-management platform used across multiple sports venues (PHP, JavaScript).' },
  { when: 'Aug 2019 – Dec 2022', role: 'Full Stack Developer (.NET / Angular)', org: 'CED Tunisia', what: 'Built international insurance and expertise platforms, from project start to go-live.' },
  { when: 'Feb 2019 – Jun 2019', role: 'End-of-studies project', org: 'Yuso', what: 'E-mail communication and template microservice (Ruby on Rails, Sidekiq, React.js).' },
];

export const PROJECTS = [
  { name: 'Instant Expertise', what: 'International claims and expert management with remote video expertise. Azure AD B2C sign-in and Azure DevOps pipelines.', stack: '.NET 6 · Angular 10 · Azure' },
  { name: 'ARVAL / EUREXO', what: 'Case creation, e-mail form configuration, content consultation and a mobile-friendly instant-expertise flow.', stack: '.NET Core · Angular 10 · EF' },
  { name: 'Prospect', what: 'Multilingual insurance case management, started from scratch with the team and taken to go-live.', stack: '.NET · Angular 8 · Microservices' },
  { name: 'Expertise Forms Portal', what: 'Web portal for mobility experts: components, APIs, unit tests and fixes.', stack: '.NET · Angular 8 · xUnit' },
];

export const EDUCATION = [
  { when: '2016 – 2019', what: 'Engineering Degree in Computer Science (Software Engineering & Information Systems)', where: 'ENSI, Manouba' },
  { when: '2014 – 2016', what: 'Preparatory cycle, Physics & Chemistry', where: 'IPEIM, Monastir' },
  { when: 'High school', what: 'Bachelor of Experimental Sciences', where: 'High School Enfidha 2, Sousse' },
];

export const CERTS = [
  { when: 'Nov 2026', what: 'GitHub Copilot (GH-300)', where: 'Microsoft' },
  { when: 'Feb 2025', what: 'Scrum Master Certified (SMC™)', where: 'SCRUMstudy' },
];
