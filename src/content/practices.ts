import type { Practice } from '@/types/portfolio';

export const practicesSection = {
  title: 'Engineering Practices',
};

export const practices: Practice[] = [
  {
    id: 'multi-tenant',
    title: 'Multi-tenant Architecture',
    description: 'Request-scoped tenant isolation enforced at the middleware layer across shared-schema tenant_id filtering and per-client PostgreSQL schemas.',
  },
  {
    id: 'distributed-systems',
    title: 'Distributed Systems & Microservices',
    description: 'Decoupled service boundaries with dedicated per-service databases and shared internal schema packages.',
  },
  {
    id: 'ai-llm-pipelines',
    title: 'AI & LLM Pipelines',
    description: 'LangGraph Corrective RAG, pgvector HNSW retrieval, resilient multi-provider LLM fallbacks, and LangSmith tracing.',
  },
  {
    id: 'concurrency-idempotency',
    title: 'Concurrency & Idempotency',
    description: 'Pessimistic row locking (SELECT FOR UPDATE), idempotent webhooks, and circuit breakers.',
  },
  {
    id: 'database-design',
    title: 'Database Design & Tuning',
    description: 'PostgreSQL relational modeling, Alembic migrations, strategic indexing, and N+1 query elimination.',
  },
  {
    id: 'async-caching',
    title: 'Async Queues & Caching',
    description: 'Celery, RQ, and RabbitMQ priority queues for heavy I/O paired with Redis hot-path caching.',
  },
  {
    id: 'api-auth-security',
    title: 'API Design & Auth Security',
    description: 'Versioned REST APIs with OpenAPI specs, Pydantic validation, stateless JWT and OTP auth, and service-layer RBAC.',
  },
  {
    id: 'testing-automation',
    title: 'Load Testing & Automation',
    description: 'Locust concurrency benchmarks (10,000+ users), Pytest and JUnit suites, with Playwright and SQL automation.',
  },
  {
    id: 'deployment',
    title: 'Containerized Deployment',
    description: 'Dockerized services on Linux, AWS, and Azure behind Nginx and Traefik with CI/CD pipelines.',
  },
];
