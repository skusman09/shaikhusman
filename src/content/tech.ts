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
      { name: 'Java 17' },
      { name: 'Spring Boot', primary: true },
      { name: 'Spring Security' },
      { name: 'SQLAlchemy', primary: true },
      { name: 'asyncpg' },
      { name: 'JPA / Hibernate' },
      { name: 'Pydantic' },
      { name: 'Swagger / OpenAPI' },
    ],
  },
  {
    category: 'Databases, Caching & Async',
    items: [
      { name: 'PostgreSQL', primary: true },
      { name: 'pgvector (HNSW)', primary: true },
      { name: 'Redis', primary: true },
      { name: 'RabbitMQ', primary: true },
      { name: 'Celery & Beat', primary: true },
      { name: 'RQ' },
      { name: 'APScheduler' },
      { name: 'Alembic' },
      { name: 'MySQL' },
      { name: 'SQL Server' },
    ],
  },
  {
    category: 'AI, LLM & Computer Vision',
    items: [
      { name: 'LangGraph', primary: true },
      { name: 'LangChain' },
      { name: 'Corrective RAG (CRAG)', primary: true },
      { name: 'LangSmith' },
      { name: 'Multi-LLM Fallbacks' },
      { name: 'OpenCV' },
      { name: 'MediaPipe' },
    ],
  },
  {
    category: 'Cloud, DevOps & Infrastructure',
    items: [
      { name: 'Docker', primary: true },
      { name: 'Docker Compose' },
      { name: 'AWS (EC2, S3)', primary: true },
      { name: 'Azure' },
      { name: 'Linux / Ubuntu' },
      { name: 'Nginx' },
      { name: 'Traefik' },
      { name: 'GitHub Actions / CI/CD' },
      { name: 'Cloudflare & Render' },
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
      { name: 'JUnit / JaCoCo' },
      { name: 'Playwright' },
      { name: 'Pandas' },
    ],
  },
  {
    category: 'Supporting Frontend',
    items: [
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Astro' },
      { name: 'TailwindCSS' },
      { name: 'LiteRT.js & OpenCV.js WASM' },
    ],
  },
];
