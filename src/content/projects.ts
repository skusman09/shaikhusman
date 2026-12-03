import type { Project } from '@/types/portfolio';

export const projectsSection = {
  title: 'Personal Projects',
  description: 'Independent exploration into distributed backend architectures, agentic AI systems, and cloud infrastructure. These projects exist outside of professional work — to learn by building, benchmarking, and deploying real-world production systems.',
};

export const projects: Project[] = [
  {
    id: 'lib-mgmt-saas',
    title: 'LibraOne — AI-Powered Multi-Tenant Library SaaS',
    link: 'https://libraone.pages.dev/',
    description: 'Enterprise multi-tenant library management SaaS featuring Corrective RAG (CRAG) with LangGraph, on-device Edge ML document scanning via LiteRT.js & OpenCV.js WASM, pessimistic concurrency circulation, and Razorpay recurring subscriptions.',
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
      'React 18',
      'Cloudflare',
      'Docker'
    ],
    businessContext: 'Modernizes physical library operations for multi-tenant residential societies and campuses, providing 1-click circulation, automated late fine calculations, real-time stock audits, and self-serve AI book discovery with zero recurring server-side vision API costs.',
    responsibilities: [
      'Architected a partition-scoped multi-tenant backend with FastAPI/asyncpg and SQLAlchemy 2.0, enforcing tenant isolation via scoped dependency injection and distributed Redis Lua rate limiters (<2ms overhead).',
      'Engineered an Adaptive Corrective RAG (CRAG) state machine using LangGraph and LangChain Core with query rewriting, pgvector HNSW cosine search (<300ms), and LangSmith observability.',
      'Implemented an on-device Edge ML document scanner using Google LiteRT.js (TFLite WASM/WebGPU) and OpenCV.js WASM for 30+ FPS perspective unwarping and barcode detection with zero cloud inference costs.',
      'Designed a concurrency-safe circulation engine using row-level pessimistic locking (SELECT ... FOR UPDATE) to prevent double-checkout race conditions on physical copies.',
      'Built automated batch catalog ingestion with multi-source fallback (Open Library, Google Books) and Razorpay recurring subscription billing with webhook reconciliation.',
      'Implemented an asynchronous background supervisor daemon for daily overdue fine calculations and queued SMTP email notifications.'
    ],
    architecture: 'Partition-scoped Multi-Tenant Monolith with asynchronous background supervisor loops, PostgreSQL pgvector (1536-dim HNSW cosine ops), client-side Web Worker tensor inference, and an idempotent multi-provider LLM cascade with circuit breaking (Groq, Gemini, SambaNova, BytePlus, OpenRouter).',
    engineeringDecisions: [
      'Implemented client-side LiteRT.js + OpenCV.js instead of cloud vision APIs to eliminate recurring OCR costs and maintain sub-second scan speeds.',
      'Used row-level pessimistic locking (SELECT FOR UPDATE) on physical book copies to guarantee inventory consistency under concurrent librarian checkouts.',
      'Built a multi-provider LLM cascade with circuit-breaking and automatic failover to prevent vendor downtime.',
      'Adopted SHA-256 request fingerprinting with 24-hour sessionStorage idempotency keys to prevent duplicate billing or imports during transient network failures.'
    ],
    keyLearnings: [
      'Cyclical state machines in LangGraph with grading gates drastically improve domain search retrieval precision compared to traditional linear RAG chains.',
      'Offloading heavy image tensor normalization and OpenCV homography transforms to a dedicated Web Worker is critical to preserving a smooth 30+ FPS camera viewfinder on mobile devices.'
    ]
  },
  {
    id: 'staffone',
    title: 'StaffOne — Multi-Tenant Workforce Management SaaS',
    link: 'https://staffoneportal.pages.dev/',
    description: 'A multi-tenant Workforce Management SaaS centralizing onboarding, attendance, leave, and automated payroll with sub-50 ms query performance.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'RQ', 'SQLAlchemy', 'APScheduler', 'React', 'Docker'],
    businessContext: 'Unifies fragmented HR operations into a single multi-tenant platform with strict RBAC, timezone-aware attendance tracking, and accurate automated payroll.',
    responsibilities: [
      'Architected a Layered Modular Monolith backend in FastAPI & PostgreSQL with strict RBAC, achieving sub-50 ms query times.',
      'Engineered an automated monthly payroll engine using Python Decimal, processing 1,000+ records with zero calculation drift alongside overlapping leave validation.',
      'Optimized the async task pipeline using Redis Queue (RQ) and APScheduler for background workflows like PDF slip generation, increasing overall API throughput by 40%.'
    ],
    architecture: 'Layered Modular Monolith with Repository pattern to ensure a highly testable codebase decoupled from the database.',
    engineeringDecisions: [
      'Chose a Modular Monolith over microservices to eliminate distributed transaction overhead while keeping domain boundaries clean.',
      'Adopted Redis Queue (RQ) and APScheduler for asynchronous task processing to maintain minimal operational overhead compared to heavy message brokers.'
    ],
    keyLearnings: [
      'Timezone-aware attendance tracking requires strict UTC normalization at the database layer with localized presentation at the frontend boundary.'
    ]
  },
  {
    id: 'resource-booking-system',
    title: 'ReserveOne — Resource Reservation Engine',
    github: 'https://github.com/skusman09/ResourceBookingSystem',
    description: 'An enterprise-grade RESTful reservation engine built with Java 17 and Spring Boot for concurrency-safe resource booking and role-based access.',
    technologies: ['Java 17', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Docker', 'JWT'],
    businessContext: 'Provides a robust, scalable foundation for organizations to manage complex resource availability, prevent double-booking, and enforce reservation status workflows.',
    responsibilities: [
      'Prevented booking race conditions via PostgreSQL row-level pessimistic locks and time-slot overlap queries.',
      'Eliminated Hibernate N+1 queries (reducing O(N) queries to O(1)) using JPA Entity Graphs to prevent database connection leaks.',
      'Architected stateless REST APIs with JWT/RBAC authentication (ADMIN/USER roles), achieving 82% coverage across 90 JUnit/JaCoCo tests.'
    ],
    architecture: '12-Factor App methodology following classic Spring Boot controller-service-repository patterns with containerized PostgreSQL deployment.',
    engineeringDecisions: [
      'Leveraged JPA Entity Graphs and Spring Data JPA Specifications for dynamic multi-criteria queries without N+1 overhead or brittle native SQL concatenation.',
      'Applied PostgreSQL row-level pessimistic locking and time-slot overlap checks during slot confirmation to eliminate race conditions and double-booking.'
    ],
    keyLearnings: [
      'Modeling booking states as an explicit finite state machine prevents illegal status transitions and reduces defensive business check clutter.'
    ]
  },
  {
    id: 'payment-service-poc',
    title: 'Payment Service POC',
    github: 'https://github.com/MYXPS09/ResilientPaymentProcessingService',
    description: 'A Modular Monolith simulating a production-grade payment service to validate resilience patterns like circuit breakers and idempotency.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Pydantic'],
    businessContext: 'Validates core distributed system resilience patterns required to handle asynchronous payment lifecycle events safely against external gateway failures.',
    responsibilities: [
      'Implemented a custom 3-state Circuit Breaker (CLOSED, OPEN, HALF_OPEN) with async locks.',
      'Configured Celery and Redis to handle asynchronous background processing of payment state transitions.'
    ],
    architecture: 'Strict Idempotency via database constraints and Pessimistic Locking (SELECT FOR UPDATE SKIP LOCKED) to guarantee At-Least-Once Delivery without duplicates.',
    engineeringDecisions: [
      'Implemented an asynchronous 3-state circuit breaker to fast-fail transactions during downstream payment gateway outages.',
      'Used SELECT FOR UPDATE SKIP LOCKED in background consumer workers to achieve conflict-free concurrent payment processing.'
    ],
    keyLearnings: [
      'True financial transaction idempotency requires pairing unique idempotency key constraints with atomic distributed lock acquisition in Redis.'
    ]
  },
  {
    id: 'gesture-draw',
    title: 'Air Canvas (Gesture Draw)',
    github: 'https://github.com/skusman09/gesture-draw',
    description: 'A real-time computer vision application using webcam input and MediaPipe hand tracking to paint on a virtual canvas.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    businessContext: 'An interactive exploration of computer vision capabilities allowing mid-air drawing without physical input devices.',
    responsibilities: [
      'Integrated Google MediaPipe for high-performance, real-time hand landmark detection.',
      'Developed gesture recognition algorithms distinguishing between drawing, erasing, and UI interaction.'
    ]
  },
  {
    id: 'ctc-pizzeria',
    title: 'CTC Pizzeria',
    link: 'https://ctc-pizzeria.pages.dev/',
    description: 'A modern, responsive web application for a local pizza restaurant featuring an intuitive menu UI.',
    technologies: ['React', 'Web Development', 'Responsive Design', 'Frontend'],
    businessContext: 'A seamless digital storefront enhancing customer engagement and streamlining online ordering.'
  }
];
