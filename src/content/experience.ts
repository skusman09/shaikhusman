import type { ExperienceItem } from '@/types/portfolio';

export const experienceSection = {
  title: 'Engineering Experience',
  description: 'From April 2024 to May 2026, I worked at Suflon Tech LLP—starting by designing MDPlix’s UI/UX product flows before transitioning into core backend engineering across multi-tenant platforms, enterprise consulting, and internal automation.',
  platformEvolutionHeading: 'Platform Architecture Evolution',
  platformEvolutionPlaceholder: `                    MDPlix
                      │
                      │
          Reusable Backend Platform
                      │
      ┌───────────────┼───────────────┐
      │               │               │
 UrbanHouzz     AzentikForce     Shoppyforce`,
  productEngineeringHeading: 'Professional Projects',
  enterpriseConsultingHeading: 'Enterprise Consulting',
  internalEngineeringHeading: 'Engineering Automation & Tools',
};

export const experience: ExperienceItem[] = [
  {
    id: 'mdplix',
    title: 'MDPlix',
    role: 'Backend Software Engineer',
    dateRange: 'Healthcare Platform',
    category: 'Product Engineering',
    description: 'Architected core backend services, relational schemas, and FastAPI/Pydantic REST APIs for clinical and financial workflows.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'AWS'],
    businessContext: 'Multi-tenant B2B Healthcare Information System unifying patient records, OPD/IPD workflows, and billing across multiple clinics under strict compliance requirements.',
    responsibilities: [
      'Architected core backend services and relational database schemas from scratch.',
      'Built strict RESTful APIs using FastAPI and Pydantic for clinical and financial workflows.',
      'Offloaded heavy synchronous I/O (clinical PDF generation, SMS notifications) to async worker queues.',
      'Migrated infrastructure to AWS ARM64 Graviton instances using custom Docker deployment scripts.',
    ],
    architecture: 'Decoupled 12-microservice architecture allowing clinical (OPD/IPD) and financial (Billing) domains to scale independently.',
    engineeringDecisions: [
      'Dedicated PostgreSQL databases per domain paired with scoped tenant_id isolation for healthcare compliance.',
      'Async Pub/Sub via Celery and Redis to prevent Traefik API Gateway timeouts during heavy I/O spikes.',
      'Extracted shared auth and error handling into an internal Python package (mdplix_ms_common) across all services.',
    ],
    keyLearnings: [
      'Designing multi-tenant healthcare backends under strict data isolation constraints.',
      'Scaling FastAPI services cleanly with dependency injection and decoupled async workloads.',
    ],
  },
  {
    id: 'urbanhouzz',
    title: 'UrbanHouzz',
    role: 'Backend Software Engineer (Core Architect)',
    dateRange: 'Real Estate Platform',
    category: 'Product Engineering',
    description: 'Architected and deployed a 10-microservice real estate SaaS ecosystem with isolated tenants, billing, CRM, and omnichannel messaging.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'AWS'],
    businessContext: 'Multi-tenant B2B SaaS platform built for real estate businesses managing property workflows, complex billing, and real-time communications across isolated tenants.',
    responsibilities: [
      'Architected and deployed a 10-microservice ecosystem with FastAPI, async SQLAlchemy, and PostgreSQL.',
      'Built urbanhouzz_common (shared SQLAlchemy models, Pydantic schemas, JWT middlewares) to eliminate schema drift across services.',
      'Engineered an event-driven notification bus (Celery + Redis) routing SMS, Email, and WhatsApp via a Strategy pattern over Twilio and SendGrid.',
      'Built a proportional discount settlement algorithm in the billing microservice to apply flat discounts atomically without breaking ledger integrity.',
      'Developed a codebase-driven BI reporting engine using PostgreSQL materialized views and Python metadata registries.',
    ],
    architecture: 'Per-service database isolation: each domain (users, billing, CRM) runs on a dedicated PostgreSQL database so heavy analytics never lock auth tables.',
    engineeringDecisions: [
      'Packaged shared ORM models and schemas in pip-installable urbanhouzz_common—trading strict service isolation for zero schema drift and higher velocity.',
      'Global middleware extracting region_id and company_id from JWT claims into FastAPI Depends() to prevent cross-tenant leaks.',
      'Idempotent PhonePe webhook listeners verifying txn_status in PostgreSQL before processing to prevent double-crediting.',
    ],
    keyLearnings: [
      'Pragmatic shared data contracts beat strict microservice isolation when team velocity matters.',
      'Engineering idempotent, fault-tolerant financial transaction flows.',
    ],
  },
  {
    id: 'azentikforce',
    title: 'AzentikForce',
    role: 'Backend Software Engineer',
    dateRange: 'CRM & Marketing Platform',
    category: 'Product Engineering',
    description: 'Built a CRM campaign execution engine turning contact lists into controlled, measurable, team-based outreach workflows.',
    technologies: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Redis', 'Celery', 'Alembic'],
    businessContext: 'Solved sales outreach coordination: fairly splitting thousands of contacts across reps, tracking SMS/Email/WhatsApp/Call progress, and eliminating accountability gaps.',
    responsibilities: [
      'Built the Campaign Engine with runtime contact eligibility filters (location, specialization, tags) without mutating source groups.',
      'Engineered a Batch Distribution System splitting contacts fairly and enforcing sequential batch unlocking.',
      'Built a per-contact Task Execution Engine supporting Dedicated (single-channel) and All-in-One (multi-channel) modes.',
      'Implemented idempotency keys on task marking to prevent duplicate sends or double-crediting on retries.',
    ],
    architecture: 'Three independent state machines—Campaign (DRAFT → ACTIVE → COMPLETED), Batch (LOCKED → IN_PROGRESS → COMPLETED), and Contact (PENDING → IN_PROGRESS → COMPLETED).',
    engineeringDecisions: [
      'Lazy per-batch task creation instead of pre-generating tens of thousands of rows upfront, preventing DB bloat.',
      'Runtime campaign-level filtering instead of static group duplication to keep the core schema clean.',
      'Persisted all assignment and progress state in PostgreSQL so workflows resume cleanly across restarts and devices.',
    ],
    keyLearnings: [
      'Explicit state machines eliminate ambiguous intermediate states in multi-step operational workflows.',
      'Designing fairness, auditability, and resumability as first-class backend constraints.',
    ],
  },
  {
    id: 'shoppyforce',
    title: 'Shoppyforce',
    role: 'Backend Software Engineer',
    dateRange: 'E-commerce Platform',
    category: 'Product Engineering',
    description: 'Built and maintained an 8-microservice B2B e-commerce platform serving retail vendors, healthcare providers, and service businesses.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'RabbitMQ', 'Docker'],
    businessContext: 'Unified multi-tenant B2B e-commerce architecture handling diverse billing, catalogue, and notification needs across retail, healthcare, and service tenants.',
    responsibilities: [
      'Extended shoppyforce_common (shared ORM models, Pydantic schemas, middlewares, and RBAC permission matrices) across all 8 microservices.',
      'Built the ms_billing microservice handling retail sales invoices, purchase orders, and healthcare IPD billing lifecycles.',
      'Designed a centralized Background Job Scheduler (ms_bs) with FastAPI, Celery, and RabbitMQ supporting dynamic CRON creation via REST API.',
      'Standardized PostgreSQL tables with universal SQLAlchemy mixins for UUID primary keys, soft-deletes, and audit timestamps.',
    ],
    architecture: 'Shared PostgreSQL cluster with service-level compute isolation—trading strict DB separation for cross-domain joins and transactional integrity.',
    engineeringDecisions: [
      'Consolidated async execution into one dedicated Celery worker service (ms_bs) with Flower monitoring and a PostgreSQL-backed dynamic cron registry.',
      'Configured three RabbitMQ priority exchanges (high_priority, medium_priority, low_priority) with task_acks_late=True so bulk jobs never starve payment webhooks.',
      'Abstracted Twilio, SendGrid, and Resend behind a unified Provider interface for zero-logic hot-swapping.',
    ],
    keyLearnings: [
      'Evaluating shared-DB microservices vs. database-per-service trade-offs.',
      'Centralized task orchestration simplifies observability and scaling over scattered per-service workers.',
    ],
  },
  {
    id: 'pipeline-management',
    title: 'Pipeline Management Platform',
    role: 'Backend Software Engineer (Consulting)',
    dateRange: 'Suflon × AMSYS • Kuwait Client',
    category: 'Enterprise Consulting',
    description: 'Built a fully async FastAPI + SQLAlchemy 2.0 backend with automated incident response and geospatial team dispatching.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'APScheduler', 'Docker', 'Azure'],
    businessContext: 'Assigned by Suflon Tech LLP in partnership with AMSYS for a Kuwait-based enterprise client monitoring pipeline assets, real-time sensor payloads, water loss/leaks, and multi-org incident response.',
    responsibilities: [
      'Architected a fully asynchronous backend using FastAPI and SQLAlchemy 2.0.',
      'Engineered automated incident response and a geospatial auto-assignment service dispatching the nearest repair teams.',
      'Built an Escalation Engine monitoring alert lifecycles to auto-escalate unresolved high-priority incidents.',
      'Developed Celery-backed Excel reporting pipelines for sensor accuracy and water-loss analytics.',
    ],
    architecture: 'Clean Layered Architecture (API → Controller → Service → Repository) decoupling business logic from routing and persistence.',
    engineeringDecisions: [
      'Dynamic request routing to isolated per-client PostgreSQL schemas (identical table structure per schema within a shared DB instance).',
      'In-process APScheduler jobs monitoring escalation SLA thresholds and geospatial proximity dispatching.',
      'Custom row-level and role-based authorization (RBAC) restricting access by pipeline zone and sensitivity.',
    ],
    keyLearnings: [
      'Strict layered separation in complex enterprise consulting domains.',
      'Decoupling time-based escalation and geospatial dispatching from HTTP request lifecycles.',
    ],
  },
  {
    id: 'data-acquisition-automation',
    title: 'DC Google Automation',
    role: 'Backend/Automation Engineer',
    dateRange: 'Internal Tool',
    category: 'Internal Engineering',
    description: 'Unattended Playwright scraping engine extracting, enriching, and syncing B2B leads from Google Maps across 150+ regions.',
    technologies: ['Python', 'Playwright', 'Pandas', 'Google People API', 'PyInstaller', 'OAuth2'],
    businessContext: 'Automated high-accuracy B2B lead extraction from Google Maps across 150+ regions and 40+ specialties, syncing directly into internal CRMs and Google Contacts.',
    responsibilities: [
      'Built the Playwright orchestration engine mapping Google Maps DOM data to a standardized 30-field schema.',
      'Implemented anti-detection (user-agent rotation, viewport jittering, Gaussian scrolling delays).',
      'Built a Pandas enrichment pipeline normalizing phones, cleaning titles, geocoding missing coordinates, and deduplicating records.',
      'Integrated backend sync to proprietary CRM APIs and Google People API (OAuth2).',
    ],
    architecture: 'Standalone zero-dependency executable packaged via PyInstaller for non-technical operators.',
    engineeringDecisions: [
      'Atomic ScrapeState tracker for crash-safe resumption on overnight runs without duplicate work.',
      'Incremental CSV append on extraction rather than in-memory buffering to prevent data loss on failures.',
      'Windows ctypes (SetThreadExecutionState) to keep the host awake during multi-hour unattended runs.',
    ],
    keyLearnings: [
      'Resilient browser automation and anti-bot evasion at scale.',
      'Designing stateful, crash-recoverable batch pipelines.',
    ],
  },
  {
    id: 'backend-api-testing',
    title: 'Woctor Healthcare API Test & Load Suite',
    role: 'Internal Engineering (SDET)',
    dateRange: 'Internal Tool',
    category: 'Internal Engineering',
    description: 'Centralized Locust & Pytest load-testing suite for the Woctor healthcare ecosystem (MDPlix, LabPlix, RxPlix) catching concurrency regressions.',
    technologies: ['Python', 'Locust', 'Pytest', 'Faker', 'SQLAlchemy', 'Alembic'],
    businessContext: 'Benchmarked the Woctor (World of Doctor) healthcare microservices—MDPlix, LabPlix, and RxPlix—under high concurrency to catch silent logical regressions manual QA missed.',
    responsibilities: [
      'Built a Locust load-testing suite covering 50+ endpoints across Billing, IPD, OPD, Content, and Catalogue services.',
      'Designed stateful simulated users caching and reusing entity IDs to preserve referential integrity across workflows.',
      'Used Faker for randomized payloads to bypass backend caches during stress testing.',
      'Added deep business-logic assertions beyond HTTP 200 checks to catch silent concurrency regressions.',
    ],
    architecture: 'Interface-segregated user profiles (BackofficeUser, PortalUser, OnlineUser) mirroring real-world admin vs. public traffic.',
    engineeringDecisions: [
      'Chained CRUD endpoints into realistic cross-domain journeys (e.g., IPD checkout triggering billing).',
      'Built CatalogueBusinessRules assertions under load (e.g., verifying package selling price < MRP).',
    ],
    keyLearnings: [
      'Maintaining complex relational state across thousands of concurrent simulated users.',
      'Validating distributed system invariants under stress rather than isolated endpoint health.',
    ],
  },
  {
    id: 'sql-execution-automation',
    title: 'SQL Executable Script',
    role: 'Internal Engineering',
    dateRange: 'Internal Tool',
    category: 'Internal Engineering',
    description: 'Single-click Python CLI automating multi-GB SQL seeding with YAML dependency ordering, atomic rollbacks, and CSV/JSON reporting.',
    technologies: ['Python', 'SQLAlchemy', 'Pandas', 'PyYAML', 'PostgreSQL', 'MySQL'],
    businessContext: 'Replaced manual, error-prone seeding of massive healthcare SQL scripts (frequently broken by foreign key ordering) with a deterministic single-click CLI.',
    responsibilities: [
      'Built a cross-dialect SQLAlchemy CLI orchestrating multi-gigabyte SQL scripts across PostgreSQL, MySQL, and SQL Server.',
      'Implemented manifest-driven dependency resolution to enforce foreign-key execution order.',
      'Added configurable transaction boundaries, automatic failure rollbacks, and JSON execution reports.',
      'Integrated Pandas to export SELECT query outputs into structured CSV reports.',
    ],
    architecture: 'Atomic SQLAlchemy session context managers wrapping multi-GB scripts so mid-run failures trigger automatic session.rollback().',
    engineeringDecisions: [
      'Declarative YAML manifests over fragile cross-dialect SQL AST parsing for guaranteed dependency order.',
      'Strict Pydantic config validation and env-based credential handling.',
    ],
    keyLearnings: [
      'Cross-dialect database orchestration and pooling in SQLAlchemy.',
      'Choosing simple declarative manifests over brittle static code inference.',
    ],
  },
];
