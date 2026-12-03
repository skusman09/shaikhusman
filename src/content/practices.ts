import type { Practice } from '@/types/portfolio';

export const practicesSection = {
  title: 'Engineering Practices',
};

export const practices: Practice[] = [
  {
    id: 'api-design',
    title: 'RESTful API Design',
    description: 'Consistent, versioned APIs with strict HTTP semantics and OpenAPI contracts.',
  },
  {
    id: 'authentication',
    title: 'Authentication Systems',
    description: 'Stateless JWT access/refresh flows, OTP verification, and strict token expiry.',
  },
  {
    id: 'authorization',
    title: 'Role-Based Authorization',
    description: 'Granular tenant, role, and resource RBAC enforced cleanly at the service layer.',
  },
  {
    id: 'background-jobs',
    title: 'Background Job Architecture',
    description: 'Idempotent, retryable Celery/RQ queues for reports, billing, and notifications.',
  },
  {
    id: 'multi-tenant',
    title: 'Multi-tenant Architecture',
    description: 'Middleware-propagated tenant context with strict schema or query-level isolation.',
  },
  {
    id: 'caching',
    title: 'Caching Strategy',
    description: 'Redis caching for hot read paths with explicit invalidation on state changes.',
  },
  {
    id: 'deployment',
    title: 'Containerised Deployment',
    description: 'Dockerized services orchestrated via Compose on Linux VPS/AWS behind Nginx and Traefik.',
  },
  {
    id: 'database-design',
    title: 'Database Design',
    description: 'Domain-driven relational schemas with Alembic migrations and DB-level constraints.',
  },
  {
    id: 'automation',
    title: 'Workflow Automation',
    description: 'Automated data pipelines, SQL seeding, and Locust/Pytest regression suites.',
  },
  {
    id: 'clean-architecture',
    title: 'Modular Architecture',
    description: 'Layered router → service → repository boundaries for isolated testing and safe refactoring.',
  },
  {
    id: 'distributed-systems',
    title: 'Distributed Systems & Microservices',
    description: 'Decoupled services sharing pip-installable schema packages to eliminate data drift.',
  },
  {
    id: 'documentation',
    title: 'Engineering Documentation',
    description: 'Clear ADRs and API specs written so new engineers can onboard without friction.',
  },
];
