import type { Practice } from '@/types/portfolio';

export const practicesSection = {
  title: 'Engineering Practices',
};

export const practices: Practice[] = [
  {
    id: 'api-design',
    title: 'RESTful API Design',
    description: 'Versioned REST APIs with strict HTTP semantics, Pydantic validation, and OpenAPI specs.',
  },
  {
    id: 'auth-rbac',
    title: 'Auth & Access Control',
    description: 'Stateless JWT flows, OTP verification, and tenant/role-scoped RBAC at the service layer.',
  },
  {
    id: 'multi-tenant',
    title: 'Multi-tenant Architecture',
    description: 'Middleware-enforced tenant context with per-schema, partition, or DB-per-domain isolation.',
  },
  {
    id: 'concurrency-idempotency',
    title: 'Concurrency & Idempotency',
    description: 'Pessimistic row locking (SELECT FOR UPDATE), idempotent webhooks, and circuit breakers.',
  },
  {
    id: 'modular-microservices',
    title: 'Modular & Microservice Design',
    description: 'Layered service/repository boundaries sharing pip-installable schema libraries to prevent drift.',
  },
  {
    id: 'database-design',
    title: 'Database Design & Tuning',
    description: 'PostgreSQL relational modeling, Alembic migrations, strategic indexing, and N+1 elimination.',
  },
  {
    id: 'async-caching',
    title: 'Async Queues & Caching',
    description: 'Celery, RQ, and RabbitMQ priority queues for heavy I/O paired with Redis hot-path caching.',
  },
  {
    id: 'testing-automation',
    title: 'Load Testing & Automation',
    description: 'Locust concurrency benchmarks (10,000+ users), Pytest/JUnit suites, and Playwright/SQL tooling.',
  },
  {
    id: 'deployment',
    title: 'Containerised Deployment',
    description: 'Dockerized services on Linux, AWS, and Azure behind Nginx and Traefik with CI/CD pipelines.',
  },
];
