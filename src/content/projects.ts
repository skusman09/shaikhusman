import type { Project } from '@/types/portfolio';

export const projectsSection = {
  title: 'Personal Projects',
  description: 'Independent backend architectures, agentic AI systems, and cloud deployments built to benchmark and ship production patterns.',
};

export const projects: Project[] = [
  {
    id: 'lib-mgmt-saas',
    title: 'LibraOne — AI-Powered Multi-Tenant Library SaaS',
    link: 'https://libraone.pages.dev/',
    description: 'Manages physical libraries across campuses and societies—featuring AI book discovery (LangGraph RAG), camera book/barcode scanning, double-checkout protection, and automated Razorpay billing.',
    technologies: [
      'FastAPI',
      'PostgreSQL (pgvector)',
      'LangGraph',
      'Google LiteRT.js',
      'OpenCV.js WASM',
      'Redis',
      'SQLAlchemy 2.0',
      'LangChain Core',
      'LangSmith',
      'Razorpay',
      'Sentry',
      'Cloudflare R2',
      'React 18',
      'Docker'
    ],
    businessContext: 'Modernizes physical libraries for multi-tenant societies and campuses with 1-click circulation, automated late fines, stock audits, and AI discovery at zero server-side vision API cost.',
    responsibilities: [
      'Partition-scoped multi-tenant FastAPI/asyncpg + SQLAlchemy 2.0 backend with scoped DI isolation, Google OAuth2 workspace switching, and atomic Redis Lua rate limiters.',
      'Corrective RAG (CRAG) state machine via LangGraph and LangChain Core with relevance grading, query rewriting, pgvector HNSW search, multi-provider LLM circuit breaking, and LangSmith tracing.',
      'On-device document scanner via OpenCV.js WASM and Google LiteRT.js runtime for 30+ FPS perspective unwarping and barcode detection.',
      'Concurrency-safe circulation engine using SELECT ... FOR UPDATE to prevent double-checkout race conditions.',
      'Async background workers (DB job leases & exponential backoff) handling CSV/Excel imports, Cloudflare R2 cover uploads, Cohere embeddings, and Razorpay webhooks.',
      'Automated SMTP overdue notifications plus Sentry error and performance monitoring.',
    ],
    architecture: 'Partition-scoped multi-tenant monolith, pgvector (1536-dim HNSW cosine), Web Worker tensor inference, and multi-provider LLM cascade with circuit breaking (Groq, Gemini, SambaNova, BytePlus, OpenRouter).',
    engineeringDecisions: [
      'Client-side OpenCV.js WASM + LiteRT.js eliminates cloud OCR costs while keeping sub-second scan speeds.',
      'Row-level pessimistic locking (SELECT FOR UPDATE) guarantees inventory consistency under concurrent checkouts.',
      'Used DB-leased async workers inside FastAPI instead of separate Celery/RabbitMQ nodes to avoid extra broker/worker hosting costs while preserving crash recovery.',
      'Multi-provider LLM cascade with circuit breaking and automatic failover prevents single-vendor downtime.',
      'SHA-256 request fingerprinting with 24h sessionStorage idempotency keys prevents duplicate billing or imports.',
    ],
    keyLearnings: [
      'Cyclical LangGraph state machines with grading gates beat linear RAG chains on domain retrieval precision.',
      'Moving tensor normalization and OpenCV homography to a Web Worker preserves 30+ FPS mobile camera viewfinders.',
    ]
  },
  {
    id: 'staffone',
    title: 'StaffOne — Multi-Tenant Workforce Management SaaS',
    link: 'https://staffoneportal.pages.dev/',
    description: 'Centralizes employee onboarding, attendance tracking, leave management, and automated payroll for distributed teams with sub-50ms query performance.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'RQ', 'SQLAlchemy', 'APScheduler', 'React', 'Docker'],
    businessContext: 'Unifies fragmented HR operations into one multi-tenant platform with strict RBAC, timezone-aware attendance, and automated payroll.',
    responsibilities: [
      'Layered Modular Monolith in FastAPI & PostgreSQL with strict RBAC achieving sub-50ms query times.',
      'Automated monthly payroll engine using Python Decimal—processing 1,000+ records with zero calculation drift—plus overlapping leave validation.',
      'Optimized async pipeline with Redis Queue (RQ) and APScheduler for PDF slip generation, raising API throughput by 40%.',
    ],
    architecture: 'Layered Modular Monolith with Repository pattern for clean domain boundaries and isolated DB testing.',
    engineeringDecisions: [
      'Modular Monolith over microservices to avoid distributed transaction overhead.',
      'Redis Queue (RQ) + APScheduler for lightweight async jobs without heavy broker ops.',
    ],
    keyLearnings: [
      'Timezone-aware attendance requires strict UTC normalization in PostgreSQL and localization only at the frontend boundary.',
    ]
  },
  {
    id: 'resource-booking-system',
    title: 'ReserveOne — Resource Reservation Engine',
    github: 'https://github.com/skusman09/ReserveOne',
    description: 'Enterprise Java 17 & Spring Boot REST API for concurrency-safe resource booking, zero N+1 queries, and JWT/RBAC security.',
    technologies: ['Java 17', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Docker', 'JWT'],
    businessContext: 'Scalable reservation foundation enforcing time-slot availability, preventing double-booking, and managing reservation state transitions.',
    responsibilities: [
      'Prevented booking race conditions via PostgreSQL row-level pessimistic locks and time-slot overlap queries.',
      'Eliminated Hibernate N+1 queries (O(N) to O(1)) using JPA Entity Graphs to prevent connection pool exhaustion.',
      'Built stateless JWT/RBAC REST APIs (ADMIN/USER roles) with 82% coverage across 90 JUnit/JaCoCo tests.',
    ],
    architecture: '12-Factor Spring Boot controller–service–repository architecture with containerized PostgreSQL.',
    engineeringDecisions: [
      'JPA Entity Graphs and Spring Data JPA Specifications for dynamic queries without N+1 overhead or raw SQL.',
      'PostgreSQL row-level pessimistic locking and overlap checks on slot confirmation to eliminate double-booking.',
    ],
    keyLearnings: [
      'Modeling booking lifecycles as an explicit finite state machine prevents illegal transitions and simplifies validation.',
    ]
  },
  {
    id: 'payment-service-poc',
    title: 'Payment Service POC',
    github: 'https://github.com/skusman09/ResilientPaymentProcessingService',
    description: 'Modular Monolith simulating a resilient payment processor with a 3-state circuit breaker and strict idempotency.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Pydantic'],
    businessContext: 'Validates distributed resilience patterns for handling async payment lifecycles safely against external gateway failures.',
    responsibilities: [
      'Implemented a custom async 3-state Circuit Breaker (CLOSED, OPEN, HALF_OPEN).',
      'Configured Celery and Redis for async background payment state processing.',
    ],
    architecture: 'DB-constraint idempotency paired with SELECT FOR UPDATE SKIP LOCKED for conflict-free At-Least-Once processing.',
    engineeringDecisions: [
      'Async 3-state circuit breaker to fast-fail during downstream gateway outages.',
      'SELECT FOR UPDATE SKIP LOCKED in consumer workers for lock-free concurrent processing.',
    ],
    keyLearnings: [
      'True payment idempotency requires combining unique DB key constraints with atomic Redis distributed locks.',
    ]
  },
  {
    id: 'gesture-draw',
    title: 'Air Canvas (Gesture Draw)',
    github: 'https://github.com/skusman09/gesture-draw',
    description: 'Real-time computer vision app using webcam input and MediaPipe hand tracking to draw on a virtual canvas.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    businessContext: 'Interactive computer vision exploration enabling touchless mid-air drawing.',
    responsibilities: [
      'Integrated Google MediaPipe for real-time hand landmark detection.',
      'Built gesture recognition distinguishing drawing, erasing, and UI actions.',
    ]
  },
  {
    id: 'ctc-pizzeria',
    title: 'CTC Pizzeria',
    link: 'https://ctc-pizzeria.pages.dev/',
    description: 'Responsive web application for a local pizza restaurant featuring an intuitive menu and ordering UI.',
    technologies: ['React', 'Web Development', 'Responsive Design', 'Frontend'],
    businessContext: 'Digital storefront streamlining menu browsing and online customer engagement.'
  }
];
