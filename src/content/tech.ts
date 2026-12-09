import type { TechGroup } from '@/types/portfolio';

export const techSection = {
  title: 'Engineering Stack',
  subtitle: 'Technologies and tools I use to design, scale, and ship production backend systems.',
};

export const tech: TechGroup[] = [
  {
    category: 'Backend Languages & Frameworks',
    items: [
      { name: 'Python', primary: true },
      { name: 'FastAPI', primary: true },
      { name: 'SQLAlchemy 2.0', primary: true },
      { name: 'asyncpg' },
      { name: 'Pydantic' },
      { name: 'REST / OpenAPI' },
      { name: 'Java 17' },
      { name: 'Spring Boot' },
      { name: 'JPA / Hibernate' },
    ],
  },
  {
    category: 'Databases, Caching & Async Queues',
    items: [
      { name: 'PostgreSQL', primary: true },
      { name: 'pgvector', primary: true },
      { name: 'Alembic' },
      { name: 'MySQL' },
      { name: 'SQL Server' },
      { name: 'Redis', primary: true },
      { name: 'RabbitMQ', primary: true },
      { name: 'Celery', primary: true },
      { name: 'RQ' },
      { name: 'APScheduler' },
    ],
  },
  {
    category: 'AI, LLM & Computer Vision',
    items: [
      { name: 'LangGraph', primary: true },
      { name: 'Corrective RAG (CRAG)', primary: true },
      { name: 'LangChain Core' },
      { name: 'Multi-Provider LLM Gateway' },
      { name: 'OpenCV' },
      { name: 'MediaPipe' },
    ],
  },
  {
    category: 'Auth, Security & Resilience',
    items: [
      { name: 'JWT & RBAC', primary: true },
      { name: 'OAuth2', primary: true },
      { name: 'Redis Lua Rate Limiting', primary: true },
      { name: 'Idempotency & HMAC Webhooks' },
      { name: 'OTP Authentication' },
      { name: 'Spring Security' },
    ],
  },
  {
    category: 'Containers, Infra & CI/CD',
    items: [
      { name: 'Docker', primary: true },
      { name: 'Docker Compose' },
      { name: 'Linux / Ubuntu' },
      { name: 'Nginx' },
      { name: 'Traefik' },
      { name: 'GitHub Actions (CI/CD)' },
    ],
  },
  {
    category: 'Cloud & Edge Platforms',
    items: [
      { name: 'AWS (EC2, S3)', primary: true },
      { name: 'Cloudflare (Pages, R2, Workers)', primary: true },
      { name: 'Azure' },
      { name: 'Render' },
    ],
  },
  {
    category: 'Testing, Automation & Observability',
    items: [
      { name: 'Pytest', primary: true },
      { name: 'Locust', primary: true },
      { name: 'Playwright' },
      { name: 'JUnit & JaCoCo' },
      { name: 'Sentry' },
      { name: 'LangSmith' },
    ],
  },
  {
    category: 'Supporting Frontend',
    items: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Astro' },
      { name: 'Tailwind CSS' },
      { name: 'OpenCV.js WASM & LiteRT.js' },
    ],
  },
];
