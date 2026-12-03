import type { JourneyPhase } from '@/types/portfolio';

export const journeySection = {
  title: 'Engineering Journey',
};

export const journey: JourneyPhase[] = [
  {
    title: 'Product Design',
    description: 'Started by designing the end-to-end UX for MDPlix—learning how products are shaped before engineering begins.',
    milestones: [
      {
        title: 'Design Responsibilities',
        description: 'Wireframes, User Flows, Interactive Prototypes, UI Design, and Product Planning.',
      },
    ],
  },
  {
    title: 'Backend Foundation',
    description: 'Transitioned to backend engineering, building MDPlix with Python, FastAPI, PostgreSQL, Redis, and Docker.',
    milestones: [
      {
        title: 'Engineering Responsibilities',
        description: 'REST APIs, Authentication, Database Design, Business Logic, Scheduling, Reporting, and Notification Systems.',
      },
    ],
  },
  {
    title: 'Platform Evolution',
    description: 'Evolved the MDPlix backend into a reusable platform core—launching new domain products by adding modules rather than rewriting.',
    milestones: [
      {
        title: 'Engineering Impact',
        description: 'Reduced duplication and accelerated delivery across multiple business products.',
      },
    ],
  },
  {
    title: 'Enterprise Consulting',
    description: 'Consulted via Suflon Tech LLP with AMSYS on a Kuwait-based enterprise pipeline management platform.',
    milestones: [
      {
        title: 'Client Collaboration',
        description: 'Requirements gathering, client discussions, and independent backend delivery for an enterprise system.',
      },
    ],
  },
  {
    title: 'Internal Engineering',
    description: 'Built internal automation and QA tooling to eliminate manual bottlenecks and catch concurrency regressions.',
    milestones: [
      {
        title: 'Productivity Tools',
        description: 'Data acquisition automation, Backend API testing, and SQL execution automation.',
      },
    ],
  },
  {
    title: 'Continuous Learning',
    description: 'Independently architected and deployed LibraOne and StaffOne to push deeper into agentic AI (CRAG), edge ML, and cloud ops.',
    milestones: [
      {
        title: 'Explorations',
        description: 'Cloud deployment, Infrastructure, Backend architecture, Multi-tenant systems, Agentic AI (CRAG), Production hosting, and Performance optimization.',
      },
    ],
  },
];
