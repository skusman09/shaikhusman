import type { TechGroup } from '@/types/portfolio';

export const techSection = {
  title: 'Engineering Stack',
  subtitle: 'Technologies and tools I use to design, scale, and ship production backend systems.',
};

export const tech: TechGroup[] = [
  {
    category: 'Languages & Frameworks',
    items: [
      { name: 'Python', primary: true },
      { name: 'FastAPI', primary: true },
      { name: 'SQLAlchemy', primary: true },
      { name: 'asyncpg' },
      { name: 'Pydantic' },
      { name: 'Java 17' },
      { name: 'Spring Boot' },
      { name: 'Spring Security' },
      { name: 'JPA / Hibernate' },
    ],
  },
  {
    category: 'Databases, Caching & Async',
    items: [
      { name: 'PostgreSQL', primary: true },
      { name: 'pgvector (HNSW)', primary: true },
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
      { name: 'LangChain' },
      { name: 'Corrective RAG (CRAG)', primary: true },
      { name: 'LangSmith' },
      { name: 'Multi-Provider LLM Gateway' },
      { name: 'OpenCV' },
      { name: 'MediaPipe' },
    ],
  },
  {
    category: 'Cloud, DevOps & Observability',
    items: [
      { name: 'Docker', primary: true },
      { name: 'Docker Compose' },
      { name: 'AWS (EC2, S3)', primary: true },
      { name: 'Azure' },
      { name: 'Cloudflare (Pages, R2)' },
      { name: 'Render' },
      { name: 'Linux / Ubuntu' },
      { name: 'Nginx' },
      { name: 'Traefik' },
      { name: 'GitHub Actions (CI/CD)' },
      { name: 'Sentry' },
    ],
  },
  {
    category: 'Security, Testing & Automation',
    items: [
      { name: 'JWT & RBAC', primary: true },
      { name: 'OAuth2' },
      { name: 'OTP Authentication' },
      { name: 'Pytest', primary: true },
      { name: 'Locust', primary: true },
      { name: 'JUnit & JaCoCo' },
      { name: 'Playwright' },
    ],
  },
  {
    category: 'Supporting Frontend',
    items: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Astro' },
      { name: 'Tailwind CSS' },
      { name: 'LiteRT.js & OpenCV.js WASM' },
    ],
  },
];
