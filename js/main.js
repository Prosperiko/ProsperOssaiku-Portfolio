/* ==========================================================================
   Prosper Ossaiku, portfolio engine. Vanilla JS, no dependencies.
   ONE DATA object holds every fact. Update content there only.
   ========================================================================== */
'use strict';

/* --------------------------------------------------------------------------
   DATA: single source of truth. All facts match the original site files.
   -------------------------------------------------------------------------- */
const DATA = {

  profile: {
    name: 'Prosper Ossaiku',
    email: 'prosperossaiku@gmail.com',
    github: 'https://github.com/Prosperiko',
    linkedin: 'https://linkedin.com/in/prosper-ossaiku',
    x: 'https://x.com/Prospericode',
    resume: 'resume/ProsperOs_res.pdf',
    tz: 'Africa/Lagos',
  },

  projects: [
    {
      id: 'giscopo', name: 'GIScopo - Automated Academic Report Engine',
      domain: 'GEOSPATIAL · SAAS', cats: ['saas'],
      img: 'img/backgound/gis.webp', alt: 'GIScopo screenshot',
      live: 'https://giscopo.onrender.com', repo: 'https://github.com/Prosperiko/giscopo',
      tags: ['Python', 'FastAPI', 'Paystack', 'OpenAI API', 'Groq API', 'Google API'],
      summary: 'Ingests raw spatial data from Google Earth Engine and programmatically compiles clean, structured PDF reports with AI-generated insights.',
      problem: 'Generating standardized spatial topology reports manually was a slow, error-prone process that bottlenecked spatial data analysis. Researchers and students spent hours formatting raw satellite data into usable academic reports.',
      solution: 'I engineered GIScopo, deployed on Render, connecting to the Google Earth Engine API to ingest raw spatial data and compile it into clean, structured PDF reports with AI-generated insights and satellite imagery of specified locations.',
      arch:
`┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   Client    │────▶│   FastAPI    │────▶│   Postgres   │
│  (Browser)  │     │   (Python)   │     │   (Reports)  │
└─────────────┘     └──────────────┘     └──────────────┘
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
        ┌─────────┐  ┌──────────┐  ┌──────────┐
        │ Google  │  │  OpenAI  │  │ Paystack │
        │  API    │  │   API    │  │ (Payments)│
        └─────────┘  └──────────┘  └──────────┘`,
      metrics: [
        { v: '4h → 3m', l: 'REPORT GENERATION' },
        { v: 'Auto', l: 'FORMATTING' },
        { v: '3', l: 'APIS INTEGRATED' },
        { v: 'CI/CD', l: 'DEPLOYMENT' },
      ],
    },
    {
      id: 'keepr',
      name: 'Keepr - Personal Knowledge Hub',
      domain: 'AI · SAAS · HYBRID SEARCH',
      cats: ['saas', 'ai'],
      img: 'img/backgound/keepr.webp',
      alt: 'Keepr app screenshot',
      live: 'https://keepr.saveditsomewhere.workers.dev',
      repo: 'https://github.com/saver123455678909',
      tags: ['Python', 'FastAPI', 'Supabase', 'pgvector', 'Gemini', 'Next.js 16'],
      summary: 'Save links and notes in one tap. An AI worker enriches each item with a title, summary, tags and a 768-dim embedding, then hybrid keyword + semantic search finds anything by description.',
      problem: 'People save links and notes across five different apps and never find them again. Pure keyword search misses paraphrases; pure vector search misses exact handles and URLs.',
      solution: 'I developed the api and database for the FastAPI app with SQLAlchemy 2.0 async Core on Supabase Postgres with pgvector. Supabase Auth JWTs verified against rotating JWKS keys (ES256/RS256). A worker enriches saves with Gemini (Claude Haiku fallback), writes a tsvector search_text plus a 768-dim embedding, and flips items to ready. Keyword ts_rank_cd and cosine similarity fuse through Reciprocal Rank Fusion; every query is isolated by user_id from the verified JWT.',
      arch:
`┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│  Next.js 16 │────▶│   FastAPI    │────▶│   Supabase   │
│  (Cloudflare)│    │   (Python)   │     │   Postgres   │
└─────────────┘     └──────────────┘     └──────────────┘
                            │                  │ pgvector
                            ▼                  ▼
                     ┌──────────┐       ┌─────────────┐
                     │  Worker  │──────▶│ HNSW + GIN  │
                     │ (enrich) │       │  indexes    │
                     └──────────┘       └─────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │ Gemini (Claude Haiku    │
              │ fallback) tags + embed  │
              └─────────────────────────┘`,
      metrics: [
        { v: '343', l: 'TESTS PASSING' },
        { v: '768-dim', l: 'VECTOR EMBEDDINGS' },
        { v: 'RRF', l: 'KEYWORD + VECTOR FUSION' },
        { v: 'ES256', l: 'JWKS JWT VERIFICATION' },
      ],
    },
    {
      id: 'kobokeeper',
      name: 'KoboKeeper - Offline-First Receipt Bookkeeper',
      domain: 'FINTECH · LOCAL AI',
      cats: ['ai'],
      img: 'img/backgound/kobokeeper.webp',
      alt: 'KoboKeeper dashboard',
      live: 'https://kobokeeper.onrender.com',
      repo: 'https://github.com/Prosperiko/kobokeeper',
      tags: ['Python', 'FastAPI', 'Ollama', 'Gemma 3', 'OCR'],
      summary: 'Offline-first receipt bookkeeper for freelancers and small businesses. Structured receipt data is extracted locally with OCR plus a local Gemma 3 LLM through Ollama — no financial document ever leaves the machine.',
      problem: 'Freelancers and small businesses drown in paper receipts, and the OCR tools that digitize them ship sensitive financial documents to third-party cloud APIs.',
      solution: 'I built a fully local pipeline: snap a receipt, OCR extracts the raw text, and a Gemma 3 (4B) model running through Ollama structures merchant, amounts, dates and line items into a searchable ledger, served through a FastAPI dashboard.',
      arch:
`┌─────────────┐     ┌──────────────┐     ┌──────────┐
│  Receipt    │────▶│   FastAPI    │────▶│  SQLite  │
│  (upload)   │     │   (Python)   │     │  ledger  │
└─────────────┘     └──────────────┘     └──────────┘
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
        ┌──────────┐               ┌──────────┐
        │   OCR    │               │  Ollama  │
        │  engine  │               │ Gemma 3  │
        └──────────┘               │  (4B)    │
                                   └──────────┘`,
      metrics: [
        { v: '100%', l: 'LOCAL PROCESSING' },
        { v: '0', l: 'CLOUD API CALLS' },
        { v: '4B', l: 'LOCAL LLM (GEMMA 3)' },
        { v: '1', l: 'CMD TO RUN (UVICORN)' },
      ],
    },
    {
      id: 'fincom', name: 'Fincom - Finance Tracker',
      domain: 'FINTECH · FULL-STACK', cats: ['fullstack'],
      img: 'img/backgound/fincom.webp', alt: 'Fincom screenshot',
      live: 'https://fincom.onrender.com', repo: 'https://github.com/Prosperiko/fincom',
      tags: ['Python', 'Flask', 'SQLite', 'OpenAI API'],
      summary: 'Streamlined expense tracking with a robust backend that securely logs, categorizes, and calculates daily financial transactions.',
      problem: 'Most personal finance tools are bloated, making it overly complex for users to simply track what comes in and what goes out. Users needed a lightweight, focused tool without full-suite overhead.',
      solution: 'I led the team that designed and built Fincom (MVP): a streamlined expense tracker with a robust Flask backend that securely logs, categorizes, and calculates daily transactions, plus an OpenAI-powered chatbot for personalized financial recommendations.',
      arch:
`┌─────────────┐     ┌──────────────┐     ┌──────────┐
│   Client    │────▶│  Flask API   │────▶│  SQLite  │
│  (Browser)  │     │  (Python)    │     │  (ORM)   │
└─────────────┘     └──────────────┘     └──────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │  OpenAI API  │
                     │  (Chatbot)   │
                     └──────────────┘`,
      metrics: [
        { v: '<200ms', l: 'API RESPONSE' },
        { v: 'OpenAI', l: 'SPENDING CHATBOT' },
        { v: 'bcrypt', l: 'AUTH HASHING' },
      ],
    },
    {
      id: 'drid', name: 'DRID Launchpad - Idea Validation Platform',
      domain: 'COMMUNITY · FULL-STACK', cats: ['fullstack'],
      img: 'img/backgound/drid.webp', alt: 'DRID Launchpad screenshot',
      live: 'https://drid-launchpad.onrender.com', repo: 'https://github.com/Prosperiko/DRID-LAUNCHPAD',
      tags: ['Python', 'Django 6', 'SQLite', 'Gunicorn + WhiteNoise', 'Bootstrap 5', 'Render'],
      summary: 'Community platform where builders pitch startup ideas, gather upvotes, and debate in threads, with live trending rankings and a self-reseeding demo pipeline.',
      problem: 'Builders needed a low-friction place to pressure-test startup ideas with real community signal before committing months to them.',
      solution: 'A full-stack Django 6 platform with upvotes, comment threads, live trending rankings, search, and a demo pipeline that re-seeds itself on every deploy. Served with Gunicorn and WhiteNoise on Render.',
      arch:
`┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Client    │────▶│   Django 6   │────▶│   SQLite    │
│  (Browser)  │     │  (Gunicorn)  │     │  (migrated +│
└─────────────┘     └──────────────┘     │   seeded)   │
                                         └─────────────┘
                        │
                        ▼
                 ┌──────────────┐
                 │  WhiteNoise  │
                 │ (compressed  │
                 │static files) │
                 └──────────────┘`,
      metrics: [
        { v: '8', l: 'IDEAS AUTO-SEEDED' },
        { v: '0', l: 'SECRETS IN CODE' },
        { v: '1', l: 'VOTE/USER (DB-ENFORCED)' },
        { v: 'Auto', l: 'DEPLOY ON EVERY PUSH' },
      ],
    },
    {
      id: 'docai', name: 'AI Document Intelligence Engine',
      domain: 'AI · RAG & OCR', cats: ['ai'],
      img: 'img/backgound/docai.webp', alt: 'AI Document Intelligence Engine screenshot',
      live: 'https://docuaimind.streamlit.app/', repo: 'https://github.com/Prosperiko/GEN-AI-Project',
      tags: ['Python', 'OpenAI API', 'RAG', 'OCR'],
      summary: 'BYOK platform to upload documents and query them in real time using RAG and OCR, bypassing standard subscription limits.',
      problem: 'Free-tier conversational AI platforms strictly limit document uploads and query volumes, leaving students and researchers blocked during critical study sessions.',
      solution: 'I developed a custom platform integrating OpenAI, Retrieval-Augmented Generation, and OCR scanning with a BYOK model. Users plug in their own keys and bypass subscription limits. ChromaDB for vector search, Tesseract for scanned documents.',
      arch:
`┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Client    │────▶│  Streamlit   │────▶│  ChromaDB   │
│  (Browser)  │     │   (Python)   │     │  (Vectors)  │
└─────────────┘     └──────────────┘     └─────────────┘
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
        ┌──────────┐               ┌──────────┐
        │  OpenAI  │               │   OCR    │
        │   API    │               │ (Tesseract)
        │ (BYOK)   │               └──────────┘
        └──────────┘`,
      metrics: [
        { v: 'BYOK', l: 'NO SUBSCRIPTION NEEDED' },
        { v: 'RAG + OCR', l: 'SCANNED DOCS SUPPORTED' },
        { v: 'ChromaDB', l: 'VECTOR SEARCH' },
        { v: 'Tesseract', l: 'OCR ENGINE' },
      ],
    },
    {
      id: 'xthetics', name: 'Xthetics',
      domain: 'RETAIL · FRONT-END', cats: ['frontend'],
      img: 'img/backgound/est.webp', alt: 'Xthetics screenshot',
      live: 'https://xthetics.vercel.app', repo: 'https://github.com/Prosperiko/xthetics',
      tags: ['HTML', 'CSS', 'Javascript', 'Vercel'],
      summary: 'Highly interactive, production-ready retail landing page with optimized media delivery and responsive design.',
      problem: 'Visual-heavy platforms often suffer from slow load times and inefficient media delivery, which damages user retention. The client needed a premium feel without sacrificing performance on Nigerian mobile networks.',
      solution: 'A static site on the Vercel edge network. Compressing and resizing visual assets cut the image payload from 2.4MB to 0.18MB and brought the page to a 100 Lighthouse score across 12+ responsive breakpoints.',
      arch:
`┌─────────────┐     ┌──────────────┐
│   Client    │────▶│ Vercel Edge  │
│  (Browser)  │     │ (CDN + HTTPS)│
└─────────────┘     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │  Compressed  │
                     │  WebP Images │
                     └──────────────┘`,
      metrics: [
        { v: '2s', l: 'LOAD TIME REDUCTION' },
        { v: '2.4→0.18MB', l: 'IMAGE PAYLOAD' },
        { v: '100', l: 'LIGHTHOUSE SCORE' },
        { v: '12+', l: 'BREAKPOINTS' },
      ],
    },
  ],

  /* GIScopo topology. Coordinates in a 640x360 viewBox. */
  topo: {
    nodes: [
      { id: 'client', x: 16, y: 150, w: 118, h: 52, label: 'CLIENT', sub: 'browser · report UI',
        role: 'Submits report jobs, polls job status, downloads the finished PDF.',
        proto: 'HTTPS · JSON',
        failure: 'Polling retries with backoff; a closed tab never loses a job because state lives in Postgres.',
        why: 'Thin client: all heavy computation and all API keys stay server-side.' },
      { id: 'fastapi', x: 200, y: 150, w: 132, h: 52, label: 'FASTAPI', sub: 'Python · GIScopo core',
        role: 'Validates input, orchestrates Earth Engine pulls, AI insight calls, and PDF compilation.',
        proto: 'REST/JSON · async handlers',
        failure: 'Per-route error handling; failed jobs are marked failed in the DB so users can retry safely.',
        why: 'One service owns orchestration; each external integration is isolated behind its own client module.' },
      { id: 'db', x: 398, y: 40, w: 132, h: 52, label: 'POSTGRES', sub: 'jobs · reports',
        role: 'Stores job state, report metadata, and user records.',
        proto: 'SQLAlchemy · async',
        failure: 'Migrations run on deploy; jobs are idempotent by request id, so retries never duplicate.',
        why: 'Transactional integrity keeps payments, jobs, and report access consistent.' },
      { id: 'gee', x: 398, y: 150, w: 132, h: 52, label: 'GOOGLE EARTH', sub: 'ENGINE · satellite data',
        role: 'Fetches raw spatial data and imagery for the requested area.',
        proto: 'GEE Python API',
        failure: 'Retries with backoff; falls back to previously cached tiles when the API is degraded.',
        why: 'The data source the entire pipeline is built around.' },
      { id: 'ai', x: 398, y: 260, w: 132, h: 52, label: 'OPENAI / GROQ', sub: 'insight generation',
        role: 'Turns raw spatial findings into the written insights section of each report.',
        proto: 'OpenAI-compatible REST',
        failure: 'Keys rotate via env vars; if quota is exhausted the report degrades to template text, never a blank page.',
        why: 'Model calls are a garnish, not a dependency: the report still ships without them.' },
      { id: 'pay', x: 590, y: 150, w: 130, h: 52, label: 'PAYSTACK', sub: 'payments · webhooks',
        role: 'Initializes transactions and verifies payment before report delivery.',
        proto: 'Paystack REST · webhooks',
        failure: 'Webhook signatures are verified; duplicate webhook events are idempotent by reference.',
        why: 'Payment state must never drift from report access rights.' },
    ],
    edges: [['client', 'fastapi'], ['fastapi', 'db'], ['fastapi', 'gee'], ['fastapi', 'ai'], ['fastapi', 'pay']],
  },

  /* Simulated API spec for GIScopo. Clearly labeled; no live calls are made. */
  api: [
    {
      id: 'create', method: 'POST', path: '/v1/reports',
      summary: 'Create a report job',
      scenarios: {
        '200': {
          status: '200 OK', err: false,
          latency: 'SIMULATED · QUEUED, NO NETWORK CALL',
          headers: [['content-type', 'application/json'], ['x-request-id', 'req_9f2c81ab40'], ['location', '/v1/reports/rpt_01H8Z2']],
          body: { id: 'rpt_01H8Z2', status: 'processing', area: 'Benin City, NG', sources: ['google-earth-engine'], insight_model: 'groq/llama-3.3-70b', eta_seconds: 180, poll: '/v1/reports/rpt_01H8Z2' },
          curl: { auth: true },
        },
        '401': {
          status: '401 UNAUTHORIZED', err: true,
          latency: 'SIMULATED · REJECTED BEFORE HANDLER',
          headers: [['content-type', 'application/json'], ['www-authenticate', 'Bearer'], ['x-request-id', 'req_9f2c81ac11']],
          body: { error: { code: 'missing_api_key', message: 'A valid API key is required. Set the Authorization header.', docs: 'https://ossaiku.me/docs#auth' } },
          curl: { auth: false },
        },
        '429': {
          status: '429 TOO MANY REQUESTS', err: true,
          latency: 'SIMULATED · RATE LIMITER TRIPPED',
          headers: [['content-type', 'application/json'], ['retry-after', '30'], ['x-ratelimit-remaining', '0'], ['x-ratelimit-limit', '60/min']],
          body: { error: { code: 'rate_limited', message: 'Quota exceeded for report generation.', retry_after_seconds: 30 } },
          curl: { auth: true },
        },
      },
    },
    {
      id: 'poll', method: 'GET', path: '/v1/reports/{id}',
      summary: 'Poll report status',
      scenarios: {
        '200': {
          status: '200 OK', err: false,
          latency: 'SIMULATED · DB READ ONLY',
          headers: [['content-type', 'application/json'], ['cache-control', 'no-store']],
          body: { id: 'rpt_01H8Z2', status: 'complete', pdf_url: '/files/rpt_01H8Z2.pdf', pages: 14, generated_in: '2m 41s', insights: { model: 'groq/llama-3.3-70b', tokens: 1930 } },
          curl: { auth: true },
        },
        '401': {
          status: '401 UNAUTHORIZED', err: true,
          latency: 'SIMULATED · REJECTED BEFORE HANDLER',
          headers: [['content-type', 'application/json'], ['www-authenticate', 'Bearer']],
          body: { error: { code: 'missing_api_key', message: 'A valid API key is required.' } },
          curl: { auth: false },
        },
        '429': {
          status: '429 TOO MANY REQUESTS', err: true,
          latency: 'SIMULATED · RATE LIMITER TRIPPED',
          headers: [['content-type', 'application/json'], ['retry-after', '5'], ['x-ratelimit-remaining', '0']],
          body: { error: { code: 'rate_limited', message: 'Slow down polling; backoff is required.', retry_after_seconds: 5 } },
          curl: { auth: true },
        },
      },
    },
    {
      id: 'pay', method: 'POST', path: '/v1/payments/initialize',
      summary: 'Initialize payment (Paystack)',
      scenarios: {
        '200': {
          status: '200 OK', err: false,
          latency: 'SIMULATED · DELEGATED TO PAYSTACK',
          headers: [['content-type', 'application/json'], ['x-request-id', 'req_9f2c81ad77']],
          body: { authorization_url: 'https://checkout.paystack.com/simulated', reference: 'gis_rpt_01H8Z2', access_code: 'sim_access_code', amount_kobo: 150000, currency: 'NGN' },
          curl: { auth: true },
        },
        '401': {
          status: '401 UNAUTHORIZED', err: true,
          latency: 'SIMULATED · REJECTED BEFORE HANDLER',
          headers: [['content-type', 'application/json'], ['www-authenticate', 'Bearer']],
          body: { error: { code: 'missing_api_key', message: 'A valid API key is required.' } },
          curl: { auth: false },
        },
        '429': {
          status: '429 TOO MANY REQUESTS', err: true,
          latency: 'SIMULATED · RATE LIMITER TRIPPED',
          headers: [['content-type', 'application/json'], ['retry-after', '60'], ['x-ratelimit-remaining', '0']],
          body: { error: { code: 'rate_limited', message: 'Payment initialization is rate limited per user.', retry_after_seconds: 60 } },
          curl: { auth: true },
        },
      },
    },
  ],

  timeline: [
    { when: 'MAR 2026 – DEC 2026', title: 'Subgroup Team Lead — Cowrywise Skill-Based Backend Engineering Program', org: 'COWRYWISE',
      desc: 'Lead a 4-person backend team, shipping 3+ lightweight microservices and external API integrations in FastAPI to optimize data retrieval and backend communication, while managing sprint deliverables and resolving technical escalations.' },
    { when: 'OCT 2025 – DEC 2025', title: 'Fullstack Engineering Intern Team Lead', org: 'PROGRAMMIFY INTERNSHIP PROGRAM (PIP4)',
      desc: 'Led a 5-person engineering team through weekly challenges and intensive Build Weeks, owning deliverables and unblocking technical issues. When a submission deadline nearly slipped, I introduced daily check-ins to keep part-time teammates aligned. We delivered on time.' },
    { when: 'JUN 2026 – PRESENT', title: 'Freelance Software Developer', org: 'FREELANCE',
      desc: 'Engineering and deploying responsive, production-ready softwares, brand pages end-to-end, from client requirements to hosting and handoff.' },
    { when: 'OCT 2025 – APR 2026', title: 'Hult Prize Campus Director', org: 'HULT PRIZE UNIBEN',
      desc: 'Drove campus-wide outreach for one of the world\'s largest student startup competitions: partnered with the university webmaster to reach every UNIBEN student through official school email, then amplified across Instagram, LinkedIn, and WhatsApp communities of 500+ members each. <a href="https://www.linkedin.com/feed/update/urn:li:activity:7459610547127439360/" target="_blank" rel="noopener">See post</a>. <b>Young Impact Leader</b> at the Hult Prize Nationals, May 2026.' },
    { when: 'JUL 2024 – SEP 2024', title: 'Data Analyst Intern', org: 'KULTUREHIRE, INDIA',
      desc: 'Completed a capstone project analyzing business data, presented through comprehensive Power BI dashboards and reports. Learned to present complex technical findings to non-technical audiences.' },
  ],

  beyond: [
    { when: 'WRITING', title: '<a href="https://www.linkedin.com/pulse/tech-startup-resource-directory-save-message-prosper-ossaiku--jq6lf/" target="_blank" rel="noopener">The Tech Resource</a>', org: 'PUBLISHED ON LINKEDIN',
      desc: 'A curated directory of tools and resources for students, developers, and startups. <a href="https://github.com/Prosperiko/The-Tech-Startup-Resource-Directory" target="_blank" rel="noopener">Browse the repo</a>.' },
    { when: 'VOLUNTEERING', title: '<a href="https://www.linkedin.com/posts/prosper-ossaiku_eyif-eyif20-edoyouthimpactforum-ugcPost-7497281647969497088-eYu-/" target="_blank" rel="noopener">Media & Communications Volunteer</a>', org: 'EYIF 2.0',
      desc: 'Worked with the media support team on photography, videography, and social media management, because products are not the only things worth capturing well.' },
  ],

  education: [
    { when: 'OCT 2026 – DEC 2026', title: 'Software Engineering Student', org: 'THE INCUBATOR HUB',
      desc: 'Revisited core software engineering principles - backend architecture, APIs, and frontend design. Built a ticketing system handling idempotency and duplicate booking, available on my repo' },
    { when: 'OCT 2025 – DEC 2025', title: 'Generative AI Track Student', org: 'THE INCUBATOR HUB',
      desc: 'Three-month intensive in software engineering with a generative AI specialization: RAG pipelines, vector embeddings, semantic search, prompt engineering, and LLM application design. Built a BYOK document-query platform (see projects).' },
    { when: 'OCT 2024 – FEB 2025', title: 'Python Data Analyst Trainee', org: 'YOMI DENZEL FOUNDATION',
      desc: 'Cleaned and standardized large datasets with Pandas and NumPy, automated repetitive analysis tasks, and built Tableau dashboards and Matplotlib analyses. Ran concurrently with the ML track.' },
    { when: 'AUG 2024 – FEB 2025', title: 'Python & Machine Learning Trainee', org: 'YOMI DENZEL FOUNDATION',
      desc: 'Cleaned and standardized datasets with Pandas and NumPy, automated repetitive analysis tasks, and built Matplotlib and Tableau dashboards. Assisted peers with debugging and code review.' },
  ],

  leadership: [
    { when: 'MAY 2026 – JUN 2026', title: 'Graduate, Aspire Leaders Program - Harvard Collaboration Cohort 2', org: 'ASPIRE INSTITUTE · HARVARD UNIVERSITY',
      desc: 'Completed the six-week global leadership program designed and delivered by Harvard faculty: strengths-based leadership assessment, negotiation, systems thinking, and cross-cultural communication alongside a global cohort of first-generation and limited-income emerging leaders.' },
    { when: 'OCT 2025 – APR 2026', title: 'Hult Prize Campus Director', org: 'HULT PRIZE UNIBEN',
      desc: 'Drove campus-wide outreach for one of the world\'s largest student startup competitions: partnered with the university webmaster to reach every UNIBEN student through official school email, then amplified across Instagram, LinkedIn, and WhatsApp communities of 500+ members each. <a href="https://www.linkedin.com/feed/update/urn:li:activity:7459610547127439360/" target="_blank" rel="noopener">See post</a>.' },
  ],

  stack: [
    { group: 'Languages & Frameworks', note: 'what the services are written in',
      rows: [
        ['Python', 'Core language across every shipped backend.'],
        ['FastAPI', 'GIScopo and the Cowrywise microservices: async handlers, typed models.'],
        ['Django 6', 'DRID Launchpad: ORM, migrations, admin.'],
        ['Flask', 'Fincom API and chatbot integration.'],
        ['JavaScript', 'Front-ends, including this site. Vanilla, no build step.'],
      ] },
    { group: 'Data & Storage', note: 'where state lives',
      rows: [
        ['PostgreSQL', 'Keepr and GIScopo reports and job state.'],
        ['SQLite', 'Fincom and DRID Launchpad persistence.'],
        ['Pandas · NumPy', 'Data cleaning, standardization, and pipeline automation.'],
        ['ChromaDB', 'Vector store behind the DocAI RAG pipeline.'],
      ] },
    { group: 'APIs & AI', note: 'external systems integrated',
      rows: [
        ['OpenAI API', 'Fincom chatbot, GIScopo insights, DocAI queries.'],
        ['Groq API', 'Fast insight generation in GIScopo reports.'],
        ['Google Earth Engine', 'Satellite imagery source for GIScopo.'],
        ['Paystack', 'Payment initialization and verification in GIScopo.'],
        ['RAG · OCR (Tesseract)', 'Keepr, Kobokeeper extraction, DocAI document querying, including scanned PDFs.'],
        ['Scikit-learn', 'Predictive models from ML training.'],
      ] },
    { group: 'Infra & Tooling', note: 'how it ships and runs',
      rows: [
        ['Render', 'GIScopo, Fincom, DRID Launchpad deployments.'],
        ['Vercel', 'Xthetics on the edge network.'],
        ['Gunicorn + WhiteNoise', 'DRID production server and compressed static files.'],
        ['Git · GitHub', 'Version control, CI/CD deploys on every push.'],
        ['Streamlit', 'DocAI front-end.'],
        ['Bootstrap 5', 'DRID UI.'],
        ['bcrypt', 'Password hashing in Fincom.'],
        ['Tableau · Power BI · Matplotlib', 'Analytics dashboards and reports.'],
      ] },
  ],
};

/* --------------------------------------------------------------------------
   Tiny DOM helpers
   -------------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* --------------------------------------------------------------------------
   Toasts: aria-live region, polite announcements
   -------------------------------------------------------------------------- */
const toastRoot = $('#toastRoot');
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' + esc(msg);
  toastRoot.appendChild(el);
  requestAnimationFrame(() => el.classList.add('on'));
  setTimeout(() => { el.classList.remove('on'); setTimeout(() => el.remove(), 250); }, 2200);
}

function copyText(text, msg) {
  const done = () => toast(msg || 'Copied to clipboard');
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else { fallbackCopy(text, done); }
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed, select manually'); }
  ta.remove();
}

/* --------------------------------------------------------------------------
   Theme: persisted, respects prefers-color-scheme on first visit
   -------------------------------------------------------------------------- */
const themeToggle = $('#themeToggle');
const themeLabel = $('#themeLabel');
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeLabel.textContent = t.toUpperCase();
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f7f7f5' : '#0b0c0f');
}
function initTheme() {
  const stored = localStorage.getItem('po-theme');
  const t = stored || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(t);
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('po-theme', next);
  toast('Theme: ' + next);
  readDotColors();
}
themeToggle.addEventListener('click', toggleTheme);
initTheme();

/* --------------------------------------------------------------------------
   Reduced motion toggle (persisted), injected as a style override
   -------------------------------------------------------------------------- */
const RM_CSS = 'html{scroll-behavior:auto}*,*::before,*::after{animation-duration:0.01ms!important;animation-iteration-count:1!important;transition-duration:0.01ms!important}.reveal{opacity:1!important;transform:none!important}';
function setReduced(on) {
  let tag = document.getElementById('po-rm-style');
  if (on && !tag) {
    tag = document.createElement('style'); tag.id = 'po-rm-style'; tag.textContent = RM_CSS;
    document.head.appendChild(tag);
  } else if (!on && tag) { tag.remove(); }
  localStorage.setItem('po-rm', on ? '1' : '0');
}
setReduced(localStorage.getItem('po-rm') === '1');
function toggleReduced() {
  const on = !document.getElementById('po-rm-style');
  setReduced(on);
  toast('Reduced motion: ' + (on ? 'on' : 'off'));
  if (on) bctx.clearRect(0, 0, innerWidth, innerHeight);
  else { readDotColors(); sizeBg(); drawBg(); }
}

/* --------------------------------------------------------------------------
   Clock: Lagos, WAT, tabular numerals
   -------------------------------------------------------------------------- */
const railClock = $('#railClock');
const mobileClock = $('#mobileClock');
const clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: DATA.profile.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
function tick() {
  const t = clockFmt.format(new Date());
  if (railClock) railClock.textContent = t;
  if (mobileClock) mobileClock.textContent = t + ' WAT';
}
tick(); setInterval(tick, 1000);
$('#year').textContent = new Date().getFullYear();

/* --------------------------------------------------------------------------
   Reveal on scroll: transform and opacity only
   -------------------------------------------------------------------------- */


/* --------------------------------------------------------------------------
   Scroll spy + animated hairline indicator in the rail
   -------------------------------------------------------------------------- */
const spyLinks = $$('#railNavList a');
const navIndicator = $('#navIndicator');
let spyLock = false;

function setActiveSpy(id) {
  const link = spyLinks.find((a) => a.dataset.spy === id);
  if (!link) return;
  spyLinks.forEach((a) => a.classList.remove('is-active'));
  link.classList.add('is-active');
  navIndicator.style.height = link.offsetHeight + 'px';
  navIndicator.style.transform = 'translateY(' + link.offsetTop + 'px)';
  navIndicator.classList.add('on');
}
const spyObs = new IntersectionObserver((entries) => {
  if (spyLock) return;
  entries.forEach((en) => { if (en.isIntersecting) setActiveSpy(en.target.id); });
}, { rootMargin: '-30% 0px -55% 0px' });
$$('main .section[id]').forEach((s) => spyObs.observe(s));

/* --------------------------------------------------------------------------
   Shared overlay helpers: focus trap + Esc + scrim + focus restore
   -------------------------------------------------------------------------- */
// let lastFocus = null;
// function openOverlay(scrim, panel) {
//   lastFocus = document.activeElement;
//   scrim.hidden = false; panel.hidden = false;
//   requestAnimationFrame(() => { scrim.classList.add('on'); panel.classList.add('on'); });
//   document.body.style.overflow = 'hidden';
//   const focusables = getFocusables(panel);
//   (focusables[0] || panel).focus();
//   if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');
// }
// function closeOverlay(scrim, panel) {
//   scrim.classList.remove('on'); panel.classList.remove('on');
//   setTimeout(() => { scrim.hidden = true; panel.hidden = true; }, 220);
//   document.body.style.overflow = '';
//   if (lastFocus && lastFocus.focus) lastFocus.focus();
// }


let lastFocus = null;
const overlayTimers = new WeakMap();
function openOverlay(scrim, panel) {
  const t = overlayTimers.get(panel);
  if (t) { clearTimeout(t); overlayTimers.delete(panel); }
  panel.dataset.open = '1';
  lastFocus = document.activeElement;
  scrim.hidden = false; panel.hidden = false;
  requestAnimationFrame(() => { scrim.classList.add('on'); panel.classList.add('on'); });
  document.body.style.overflow = 'hidden';
  const focusables = getFocusables(panel);
  (focusables[0] || panel).focus();
  if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');
}
function closeOverlay(scrim, panel) {
  if (panel.dataset.open !== '1') return;
  delete panel.dataset.open;
  scrim.classList.remove('on'); panel.classList.remove('on');
  const t = setTimeout(() => { scrim.hidden = true; panel.hidden = true; overlayTimers.delete(panel); }, 220);
  overlayTimers.set(panel, t);
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function getFocusables(root) {
  return $$('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])', root)
    .filter((el) => el.offsetParent !== null || el === document.activeElement);
}
function trapTab(e, panel) {
  if (e.key !== 'Tab') return;
  const f = getFocusables(panel);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* --------------------------------------------------------------------------
   Mobile drawer
   -------------------------------------------------------------------------- */
const drawerScrim = $('#drawerScrim'), mobileDrawer = $('#mobileDrawer');
function openDrawer() {
  openOverlay(drawerScrim, mobileDrawer);
  $('#menuBtn').setAttribute('aria-expanded', 'true');
}
function closeDrawer() {
  closeOverlay(drawerScrim, mobileDrawer);
  $('#menuBtn').setAttribute('aria-expanded', 'false');
}
$('#menuBtn').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
drawerScrim.addEventListener('click', closeDrawer);
$$('#mdLinks a').forEach((a) => a.addEventListener('click', closeDrawer));
mobileDrawer.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); else trapTab(e, mobileDrawer); });

/* --------------------------------------------------------------------------
   Projects: inject cards, filter chips with URL hash sync
   -------------------------------------------------------------------------- */
const projList = $('#projList');
projList.innerHTML = DATA.projects.map((p) => `
  <li>
    <div class="proj-row" data-id="${p.id}" data-cats="${p.cats.join(' ')}">
      <img class="proj-thumb" src="${p.img}" alt="${esc(p.alt)}" width="148" height="104" loading="lazy">
      <span class="proj-main">
        <span class="proj-domain">${esc(p.domain)}</span>
        <span class="proj-name">${esc(p.name)}</span>
        <span class="proj-sum">${esc(p.summary)}</span>
        <span class="proj-tags">${p.tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join('')}</span>
        <span class="proj-actions">
          <button class="proj-open" type="button" aria-haspopup="dialog">OPEN CASE STUDY →</button>
          ${p.live ? `<a class="proj-ext" href="${p.live}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)} live">live</a>` : ''}
          ${p.repo ? `<a class="proj-ext" href="${p.repo}" target="_blank" rel="noopener" aria-label="Open ${esc(p.name)} repository">code</a>` : ''}
        </span>
      </span>
    </div>
  </li>`).join('');

const chips = $$('.chip');
function applyFilter(f, updateHash) {
  chips.forEach((c) => c.classList.toggle('is-active', c.dataset.filter === f));
  $$('.proj-row').forEach((row) => {
    const show = f === 'all' || row.dataset.cats.split(' ').includes(f);
    row.classList.toggle('is-hidden', !show);
  });
  if (updateHash) history.replaceState(null, '', f === 'all' ? '#projects' : '#projects?f=' + f);
}
chips.forEach((c) => c.addEventListener('click', () => applyFilter(c.dataset.filter, true)));
const hashMatch = location.hash.match(/#projects\?f=(\w+)/);
applyFilter(hashMatch ? hashMatch[1] : 'all', false);

/* --------------------------------------------------------------------------
   Case study drawer
   -------------------------------------------------------------------------- */
const caseScrim = $('#caseScrim'), caseDrawer = $('#caseDrawer');
function openCase(id) {
  const p = DATA.projects.find((x) => x.id === id);
  if (!p) return;
  $('#drawerDomain').textContent = p.domain;
  $('#drawerTitle').textContent = p.name;
  $('#drawerBody').innerHTML = `
    <div class="cs-block"><h4>PROBLEM</h4><p>${esc(p.problem)}</p></div>
    <div class="cs-block"><h4>SOLUTION</h4><p>${esc(p.solution)}</p></div>
    <div class="cs-block"><h4>SYSTEM ARCHITECTURE</h4><pre class="cs-arch">${esc(p.arch)}</pre></div>
    <div class="cs-block"><h4>KEY METRICS</h4>
      <div class="cs-metrics">${p.metrics.map((m) => '<div class="cs-metric"><b>' + esc(m.v) + '</b><span>' + esc(m.l) + '</span></div>').join('')}</div>
    </div>
    <div class="cs-links">
      ${p.live ? `<a class="btn-primary" href="${p.live}" target="_blank" rel="noopener">Live site</a>` : ''}
      ${p.repo ? `<a class="btn-ghost" href="${p.repo}" target="_blank" rel="noopener">Source code</a>` : ''}
    </div>`;
  openOverlay(caseScrim, caseDrawer);
  $('#caseClose').focus();
}
projList.addEventListener('click', (e) => {
  const ext = e.target.closest('a');
  if (ext) { e.stopPropagation(); return; }
  const row = e.target.closest('.proj-row');
  if (row) openCase(row.dataset.id);
});
$('#caseClose').addEventListener('click', () => closeOverlay(caseScrim, caseDrawer));
caseScrim.addEventListener('click', () => closeOverlay(caseScrim, caseDrawer));
caseDrawer.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlay(caseScrim, caseDrawer); else trapTab(e, caseDrawer); });

/* --------------------------------------------------------------------------
   Tabs (Topology / API Inspector)
   -------------------------------------------------------------------------- */
const tabTopo = $('#tabbtn-topology'), tabApi = $('#tabbtn-api');
function selectTab(which) {
  const isTopo = which === 'topo';
  tabTopo.classList.toggle('is-active', isTopo); tabTopo.setAttribute('aria-selected', String(isTopo));
  tabApi.classList.toggle('is-active', !isTopo); tabApi.setAttribute('aria-selected', String(!isTopo));
  $('#tab-topology').hidden = !isTopo;
  $('#tab-api').hidden = isTopo;
}
tabTopo.addEventListener('click', () => selectTab('topo'));
tabApi.addEventListener('click', () => selectTab('api'));

/* --------------------------------------------------------------------------
   Topology: inline SVG, node selection, path highlighting, inspector
   -------------------------------------------------------------------------- */
const topo = DATA.topo;
const topoCanvas = $('#topoCanvas');
const nodeById = Object.fromEntries(topo.nodes.map((n) => [n.id, n]));
let selectedNode = 'fastapi';

function edgePath(a, b) {
  const na = nodeById[a], nb = nodeById[b];
  const x1 = na.x + na.w, y1 = na.y + na.h / 2, x2 = nb.x, y2 = nb.y + nb.h / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}
function renderTopo() {
  const edges = topo.edges.map(([a, b]) => {
    const onPath = a === selectedNode || b === selectedNode;
    return `<path class="topo-edge ${onPath ? 'is-path' : ''}" d="${edgePath(a, b)}" aria-hidden="true"/>`;
  }).join('');
  const nodes = topo.nodes.map((n) => `
    <g class="topo-node ${n.id === selectedNode ? 'is-selected' : ''}" data-node="${n.id}" tabindex="0" role="button" aria-label="Inspect ${esc(n.label)}">
      <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="7"></rect>
      <text x="${n.x + 12}" y="${n.y + 22}">${esc(n.label)}</text>
      <text class="node-sub" x="${n.x + 12}" y="${n.y + 38}">${esc(n.sub)}</text>
    </g>`).join('');
  topoCanvas.innerHTML = `<svg viewBox="0 0 740 352" role="img" aria-label="GIScopo system topology diagram">${edges}${nodes}</svg>`;
}
function renderInspector() {
  const n = nodeById[selectedNode];
  $('#nodeInspector').innerHTML = `
    <span class="insp-title">${esc(n.label)}</span>
    <dl>
      <div class="insp-row"><dt>ROLE</dt><dd>${esc(n.role)}</dd></div>
      <div class="insp-row"><dt>PROTOCOL</dt><dd class="mono" style="font-size:.72rem">${esc(n.proto)}</dd></div>
      <div class="insp-row"><dt>ON FAILURE</dt><dd>${esc(n.failure)}</dd></div>
      <div class="insp-row"><dt>WHY</dt><dd>${esc(n.why)}</dd></div>
    </dl>`;
}
topoCanvas.addEventListener('click', (e) => {
  const g = e.target.closest('.topo-node');
  if (g) { selectedNode = g.dataset.node; renderTopo(); renderInspector(); }
});
topoCanvas.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const g = e.target.closest('.topo-node');
  if (g) { e.preventDefault(); selectedNode = g.dataset.node; renderTopo(); renderInspector(); }
});
renderTopo(); renderInspector();

/* --------------------------------------------------------------------------
   API inspector: endpoints, scenarios, JSON highlight, copy cURL
   -------------------------------------------------------------------------- */
let curEp = 0, curSc = '200';
const epList = $('#epList'), scList = $('#scList');

function highlightJSON(obj) {
  const json = JSON.stringify(obj, null, 2);
  return esc(json).replace(
    /(&quot;(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\&])*?&quot;)(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
    (m, str, colon) => {
      if (str) return colon ? '<span class="tok-key">' + str + '</span>' + colon : '<span class="tok-str">' + str + '</span>';
      if (m === 'true' || m === 'false') return '<span class="tok-bool">' + m + '</span>';
      if (m === 'null') return '<span class="tok-null">' + m + '</span>';
      return '<span class="tok-num">' + m + '</span>';
    });
}
function buildCurl(ep, sc) {
  const host = 'https://giscopo.onrender.com';
  const lines = ['curl -X ' + ep.method + ' \\', '  ' + host + ep.path + ' \\'];
  if (sc.curl.auth) lines.push('  -H "Authorization: Bearer <your_api_key>" \\');
  lines.push('  -H "Content-Type: application/json"');
  if (ep.method === 'POST') lines.push("  -d '" + JSON.stringify(ep.id === 'pay' ? { report_id: 'rpt_01H8Z2', email: 'user@example.com' } : { area: 'Benin City, NG', report_type: 'spatial_topology' }) + "'");
  return lines.join('\n');
}
function renderAPI() {
  const ep = DATA.api[curEp];
  const sc = ep.scenarios[curSc];
  epList.innerHTML = DATA.api.map((e, i) => `
    <button class="ep-btn ${i === curEp ? 'is-active' : ''}" role="tab" id="ep-${i}" aria-selected="${i === curEp}" aria-controls="apiView" data-ep="${i}" type="button">
      <span class="ep-method ${e.method.toLowerCase()}">${e.method}</span>
      <span class="ep-path">${esc(e.path)}</span>
    </button>`).join('');
  const apiView = $('#apiView');
  if (apiView) apiView.setAttribute('aria-labelledby', 'ep-' + curEp);
  scList.innerHTML = Object.keys(ep.scenarios).map((k) => `
    <button class="sc-btn ${k === curSc ? 'is-active' : ''}" data-sc="${k}" type="button">${ep.scenarios[k].status}</button>`).join('');
  
  const statusEl = $('#apiStatus');
  statusEl.textContent = sc.status;
  statusEl.classList.toggle('err', sc.err);
  $('#apiLatency').textContent = sc.latency;
  $('#codeBlock').innerHTML = highlightJSON(sc.body);
  $('#apiHeaders').innerHTML = sc.headers.map(([k, v]) => '<span><b>' + esc(k) + ':</b> ' + esc(v) + '</span>').join('');
  const cc = $('#copyCurl');
  cc.classList.remove('copied');
  cc.dataset.curl = buildCurl(ep, sc);
}
epList.addEventListener('click', (e) => { const b = e.target.closest('.ep-btn'); if (b) { curEp = +b.dataset.ep; curSc = '200'; renderAPI(); } });
scList.addEventListener('click', (e) => { const b = e.target.closest('.sc-btn'); if (b) { curSc = b.dataset.sc; renderAPI(); } });
$('#copyCurl').addEventListener('click', function () {
  const btn = this;
  copyText(btn.dataset.curl, 'cURL copied');
  btn.classList.add('copied');
  setTimeout(() => btn.classList.remove('copied'), 1600);
});
renderAPI();

/* --------------------------------------------------------------------------
   Timeline and stack matrix injection
   -------------------------------------------------------------------------- */
const tlItem = (t) => `
  <li>
    <span class="tl-when">${esc(t.when)}</span>
    <div class="tl-what"><h3>${t.title}</h3><div class="tl-org">${esc(t.org)}</div><p class="tl-desc">${t.desc}</p></div>
  </li>`;
$('#timeline').innerHTML = DATA.timeline.map(tlItem).join('');
$('#beyond').innerHTML = DATA.beyond.map(tlItem).join('');
$('#education').innerHTML = DATA.education.map(tlItem).join('');
$('#leadership').innerHTML = DATA.leadership.map(tlItem).join('');

$('#stackMatrix').innerHTML = DATA.stack.map((g) => `
  <div class="matrix-group">
    <div class="matrix-group-head"><h3>${esc(g.group)}</h3><span>${esc(g.note)}</span></div>
    <table><tbody>${g.rows.map(([k, v]) => '<tr><td>' + esc(k) + '</td><td>' + esc(v) + '</td></tr>').join('')}</tbody></table>
  </div>`).join('');



const revealTargets = $$('.sec-head, .hero-line, .bento, .stats-row, .filter-bar, .proj-row, .tabs, .topo-wrap, .api-wrap, .timeline li, .sub-head, .matrix, .contact-card, .colophon');
revealTargets.forEach((el) => el.classList.add('reveal'));
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); } });
}, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
revealTargets.forEach((el) => revealObs.observe(el));
/* --------------------------------------------------------------------------
   Copy email buttons
   -------------------------------------------------------------------------- */
['railCopyEmail', 'bentoCopyEmail', 'contactCopyEmail'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => copyText(DATA.profile.email, 'Email copied'));
});

/* --------------------------------------------------------------------------
   Command palette: combobox pattern, fuzzy match, grouped commands
   -------------------------------------------------------------------------- */
const palette = $('#palette'), paletteScrim = $('#paletteScrim');
const paletteInput = $('#paletteInput'), paletteList = $('#paletteList');
let palItems = [], palActive = -1;

function buildCommands() {
  const cmds = [];
  $$('main .section[id]').forEach((s) => {
    const label = s.querySelector('.sec-title');
    cmds.push({ group: 'GO TO', label: label ? label.textContent : s.id, hint: '#' + s.id, run: () => jumpTo('#' + s.id) });
  });
  DATA.projects.forEach((p) => cmds.push({ group: 'PROJECTS', label: p.name, hint: 'case study', run: () => { jumpTo('#projects'); openCase(p.id); } }));
  cmds.push(
    { group: 'ACTIONS', label: 'Copy email address', hint: 'clipboard', run: () => copyText(DATA.profile.email, 'Email copied') },
    { group: 'ACTIONS', label: 'Copy GitHub profile URL', hint: 'clipboard', run: () => copyText(DATA.profile.github, 'GitHub URL copied') },
    { group: 'ACTIONS', label: 'Toggle dark / light theme', hint: 'T', run: toggleTheme },
    { group: 'ACTIONS', label: 'Toggle reduced motion', hint: 'a11y', run: toggleReduced },
    { group: 'ACTIONS', label: 'Open resume (PDF)', hint: 'resume', run: () => window.open(DATA.profile.resume, '_blank', 'noopener') },
    { group: 'ACTIONS', label: 'Show keyboard shortcuts', hint: '?', run: openHelp },
  );
  cmds.push(
    { group: 'LINKS', label: 'GitHub · Prosperiko', hint: 'external', run: () => window.open(DATA.profile.github, '_blank', 'noopener') },
    { group: 'LINKS', label: 'LinkedIn · prosper-ossaiku', hint: 'external', run: () => window.open(DATA.profile.linkedin, '_blank', 'noopener') },
    { group: 'LINKS', label: 'X · @Prospericode', hint: 'external', run: () => window.open(DATA.profile.x, '_blank', 'noopener') },
    { group: 'LINKS', label: 'Email · prosperossaiku@gmail.com', hint: 'mailto', run: () => { location.href = 'mailto:' + DATA.profile.email; } },
  );
  return cmds;
}
const COMMANDS = buildCommands();

/* Subsequence fuzzy match with scoring; returns score or -1 */
function fuzzy(query, text) {
  const q = query.toLowerCase(), t = text.toLowerCase();
  if (!q) return 0;
  let qi = 0, score = 0, streak = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) { qi++; streak++; score += 1 + streak; } else { streak = 0; }
  }
  if (qi < q.length) return -1;
  if (t.includes(q)) score += 20;
  return score;
}
function markMatch(query, text) {
  if (!query) return esc(text);
  const q = query.toLowerCase(), t = text.toLowerCase();
  const hit = new Array(text.length).fill(false);
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) { hit[ti] = true; qi++; }
  }
  let out = '';
  for (let i = 0; i < text.length; i++) out += (hit[i] ? '<mark>' + esc(text[i]) + '</mark>' : esc(text[i]));
  return out;
}
function renderPalette(query) {
  const scored = COMMANDS.map((c) => ({ c, s: fuzzy(query, c.label + ' ' + c.group) })).filter((x) => x.s >= 0).sort((a, b) => b.s - a.s);
  palItems = scored.map((x) => x.c);
  palActive = scored.length ? 0 : -1;
  if (!scored.length) {
    paletteList.innerHTML = '<li class="pal-empty">No matching command. Try "theme", "giscopo", or "email".</li>';
    paletteInput.setAttribute('aria-activedescendant', '');
    return;
  }
  let html = '', lastGroup = '';
  scored.forEach((x, i) => {
    if (x.c.group !== lastGroup) { html += '<li class="pal-group" aria-hidden="true">' + x.c.group + '</li>'; lastGroup = x.c.group; }
    html += `<li class="pal-item ${i === palActive ? 'is-active' : ''}" id="pal-opt-${i}" role="option" aria-selected="${i === palActive}" data-idx="${i}">${markMatch(query, x.c.label)}<span class="mono">${esc(x.c.hint)}</span></li>`;
  });
  paletteList.innerHTML = html;
  paletteInput.setAttribute('aria-activedescendant', 'pal-opt-' + palActive);
  const active = $('#pal-opt-' + palActive);
  if (active) active.scrollIntoView({ block: 'nearest' });
}
function setPalActive(i) {
  if (!palItems.length) return;
  palActive = (i + palItems.length) % palItems.length;
  $$('.pal-item', paletteList).forEach((el, j) => {
    el.classList.toggle('is-active', j === palActive);
    el.setAttribute('aria-selected', j === palActive);
  });
  paletteInput.setAttribute('aria-activedescendant', 'pal-opt-' + palActive);
  const active = $('#pal-opt-' + palActive);
  if (active) active.scrollIntoView({ block: 'nearest' });
}
function openPalette() {
  openOverlay(paletteScrim, palette);
  paletteInput.value = '';
  renderPalette('');
  paletteInput.focus();
}
function closePalette() { closeOverlay(paletteScrim, palette); }
$('#paletteTrigger').addEventListener('click', openPalette);
$('#paletteTriggerMobile').addEventListener('click', openPalette);
paletteScrim.addEventListener('click', closePalette);
paletteInput.addEventListener('input', () => renderPalette(paletteInput.value.trim()));
paletteInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setPalActive(palActive + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setPalActive(palActive - 1); }
  else if (e.key === 'Enter') {
    e.preventDefault();
    if (palItems[palActive]) { const run = palItems[palActive].run; closePalette(); run(); }
  } else if (e.key === 'Escape') { e.stopPropagation(); closePalette(); }
});
paletteList.addEventListener('click', (e) => {
  const li = e.target.closest('.pal-item');
  if (!li) return;
  const run = palItems[+li.dataset.idx].run;
  closePalette();
  run();
});
palette.addEventListener('keydown', (e) => { if (e.key !== 'Escape') trapTab(e, palette); });

/* --------------------------------------------------------------------------
   Help sheet
   -------------------------------------------------------------------------- */
const helpSheet = $('#helpSheet'), helpScrim = $('#helpScrim');
function openHelp() { openOverlay(helpScrim, helpSheet); $('#helpClose').focus(); }
function closeHelp() { closeOverlay(helpScrim, helpSheet); }
$('#helpClose').addEventListener('click', closeHelp);
helpScrim.addEventListener('click', closeHelp);
helpSheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeHelp(); else trapTab(e, helpSheet); });

/* --------------------------------------------------------------------------
   Global keyboard shortcuts. Never hijack typing in form fields.
   -------------------------------------------------------------------------- */
function jumpTo(hash) {
  const target = document.querySelector(hash);
  if (target) target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
let pendingG = false, pendingGTimer = null;
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
  const mod = e.metaKey || e.ctrlKey;

  if (mod && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (palette.hidden) openPalette(); else closePalette();
    return;
  }
  if (typing || mod) return;

  if (e.key === 'Escape') {
    if (!palette.hidden) closePalette();
    else if (!helpSheet.hidden) closeHelp();
    else if (!caseDrawer.hidden) closeOverlay(caseScrim, caseDrawer);
    else if (!mobileDrawer.hidden) closeDrawer();
    return;
  }
  if (e.key === 't' || e.key === 'T') { toggleTheme(); return; }
  if (e.key === '?') { e.preventDefault(); openHelp(); return; }
  if (e.key === 'g' || e.key === 'G') {
    pendingG = true;
    if (pendingGTimer) clearTimeout(pendingGTimer);
    pendingGTimer = setTimeout(() => { pendingG = false; pendingGTimer = null; }, 900);
    return;
  }
  if (pendingG && (e.key === 'p' || e.key === 'P')) {
    pendingG = false;
    if (pendingGTimer) { clearTimeout(pendingGTimer); pendingGTimer = null; }
    jumpTo('#projects');
  }
});

/* Close mobile drawer if viewport grows past the breakpoint */
matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
  if (e.matches && !mobileDrawer.hidden) closeDrawer();
});

/* --------------------------------------------------------------------------
   LIVING LAYER — scroll progress, cursor-reactive dot field, role rotator,
   count-up stats, thumbnail tilt. All of it respects reduced motion.
   -------------------------------------------------------------------------- */
const reducedNow = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !!document.getElementById('po-rm-style');

/* --- Scroll progress hairline --- */
const progressBar = $('#scrollProgress');
function updateProgress() {
  const el = document.documentElement;
  const max = el.scrollHeight - el.clientHeight;
  progressBar.style.transform = 'scaleX(' + (max > 0 ? Math.min(el.scrollTop / max, 1) : 0) + ')';
}
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
updateProgress();

/* --- Cursor-reactive dot field --- */
const bg = $('#bgCanvas'), bctx = bg.getContext('2d');
const pointer = { x: -9999, y: -9999 };
let dots = [], dotRGB = '107, 114, 128', accentRGB = '16, 185, 129';
function readDotColors() {
  const cs = getComputedStyle(document.documentElement);
  dotRGB = cs.getPropertyValue('--faint-rgb').trim() || '107, 114, 128';
  accentRGB = cs.getPropertyValue('--accent-rgb').trim() || '16, 185, 129';
}
function sizeBg() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  bg.width = innerWidth * dpr; bg.height = innerHeight * dpr;
  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  dots = [];
  const gap = innerWidth < 640 ? 30 : 36;
  for (let x = gap / 2; x < innerWidth; x += gap)
    for (let y = gap / 2; y < innerHeight; y += gap)
      dots.push({ x, y, ox: 0, oy: 0 });
}
function drawBg() {
  bctx.clearRect(0, 0, innerWidth, innerHeight);
  const R = 130;
  for (const d of dots) {
    const dx = d.x - pointer.x, dy = d.y - pointer.y;
    const dist = Math.hypot(dx, dy);
    let tx = 0, ty = 0, a = 0.10, near = false;
    if (dist < R) {
      const f = 1 - dist / R;
      tx = (dx / (dist || 1)) * f * 14;
      ty = (dy / (dist || 1)) * f * 14;
      a = 0.10 + f * 0.45;
      near = f > 0.55;
    }
    d.ox += (tx - d.ox) * 0.14;
    d.oy += (ty - d.oy) * 0.14;
    bctx.fillStyle = near ? 'rgba(' + accentRGB + ',' + a + ')' : 'rgba(' + dotRGB + ',' + a + ')';
    bctx.fillRect(d.x + d.ox - 0.5, d.y + d.oy - 0.5, near ? 2 : 1, near ? 2 : 1);
  }
}
function bgLoop() {
  if (!document.hidden && !reducedNow()) drawBg();
  requestAnimationFrame(bgLoop);
}

addEventListener('pointermove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
addEventListener('pointerleave', () => { pointer.x = -9999; pointer.y = -9999; });
addEventListener('resize', sizeBg);
readDotColors(); sizeBg();
if (!reducedNow()) drawBg();
requestAnimationFrame(bgLoop);

// themeToggle.addEventListener('click', () => setTimeout(readDotColors, 0));

/* --- Rotating role ticker (defaults to SOFTWARE ENGINEER with no JS) --- */
const ROLES = ['SOFTWARE ENGINEER', 'BACKEND ENGINEER', 'AI SYSTEMS BUILDER', 'API ENGINEER'];
const roleEl = $('#roleRotator');
(function rotateRole(i) {
  if (reducedNow()) { roleEl.textContent = ROLES[0]; return; }
  const word = ROLES[i % ROLES.length];
  let chars = 0;
  const erase = () => {
    if (reducedNow()) { roleEl.textContent = ROLES[0]; return; }
    chars--;
    roleEl.textContent = word.slice(0, chars);
    if (chars > 0) setTimeout(erase, 28);
    else setTimeout(() => rotateRole(i + 1), 250);
  };
  const type = () => {
    if (reducedNow()) { roleEl.textContent = ROLES[0]; return; }
    chars++;
    roleEl.textContent = word.slice(0, chars);
    if (chars < word.length) setTimeout(type, 60);
    else setTimeout(erase, 2100);
  };
  type();
})(0);

/* --- Count-up stats when the row scrolls into view --- */
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    countObs.unobserve(en.target);
    const el = en.target;
    const m = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m || reducedNow()) return;
    const target = +m[1], suffix = m[2];
    const t0 = performance.now(), dur = 900;
    (function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  });
}, { threshold: 0.5 });
$$('.stat dd').forEach((el) => countObs.observe(el));

/* --- Subtle tilt on project thumbnails (fine pointers only) --- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  projList.addEventListener('pointermove', (e) => {
    if (reducedNow()) return;
    const row = e.target.closest('.proj-row'); if (!row) return;
    const img = row.querySelector('.proj-thumb'); if (!img) return;
    const r = img.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
    img.style.transform = 'perspective(600px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(1.02)';
  });
  projList.addEventListener('pointerout', (e) => {
    const row = e.target.closest('.proj-row');
    if (row && !row.contains(e.relatedTarget)) {
      const img = row.querySelector('.proj-thumb');
      if (img) img.style.transform = '';
    }
  });
}