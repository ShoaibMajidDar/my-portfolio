/**
 * Project data — case studies of work done at CodefyU and Graphic Weave.
 * Shared by portfolio.html (index) and project.html (detail view).
 *
 * Images: drop files into the images/ folder, then list them in a project's
 * `images` array. Plain strings work, or use { src, caption } for a caption:
 *   images: ['images/quoting-01.png', { src: 'images/quoting-02.png', caption: 'Live quote view' }]
 * The Figures section only renders when the array has entries.
 */

const PROJECTS = [
  {
    id: 'quoting-platform',
    title: 'AI Quote Planner',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    ownership: 'Solo, end to end',
    year: '2025',
    summary: 'Agentic quoting engine that turns raw install lists and customer emails into priced, multi-day technician itineraries and client-ready quotes, processing up to 10 parallel batches of 100 rows each with live progress over WebSockets.',
    overview: [
      'An end-to-end, AI-native quoting platform built on FastAPI. Unstructured customer data enters through a multi-agent LangGraph workflow: an Actor agent converts messy CSV and Excel files into structured records, and a Reviewer agent validates each result against a strict schema, looping back with feedback until the output passes. Batches run in parallel and results are cached in S3 by content hash, so repeat files return instantly.',
      'Converted sites are geocoded and grouped with DBSCAN clustering, then assigned to the nearest available technician by Haversine distance. A route-optimization engine plans each technician\'s multi-day itinerary within working-hour limits, deciding between standard drives, hotel stays, and flights, and rolls travel, labor, lodging, and airfare into a fully itemized cost model.',
      'The platform also automates Samsara telematics quoting. An LLM-powered extraction agent reads installation requests straight from a Gmail inbox, extracting customer details, hardware across 30+ SKUs, legacy-device removals, timelines, and discounts. The quote is priced against the product catalogue with bundle and discount rules, combined with the routing engine\'s travel planning, and delivered as a branded Word document on company letterhead.'
    ],
    highlights: [
      'Multi-agent Actor–Reviewer workflow on LangGraph (Gemini 2.5 Flash) for self-correcting, schema-validated data conversion of CSV and Excel files up to 50 MB.',
      'Up to 10 batches of 100 rows processed in parallel, with SHA-256 content-hash S3 caching so repeat uploads skip the LLM entirely.',
      'Geospatial technician assignment using geocoding in batches of 25, DBSCAN clustering, and Haversine distance.',
      'Multi-day route optimization within a 9-hour workday, switching automatically to hotel stays beyond 150 miles and flights beyond 300, with itemized cost breakdowns across 40 metro markets.',
      'Samsara quoting agent: email-to-quote automation with Gmail ingestion, a 259-entry priced hardware catalogue, 10 legacy-device removal types, bundle and discount logic, and branded DOCX output.',
      'Real-time progress streaming over WebSockets, Excel and PDF reporting, and containerized deployment on AWS ECS with Terraform and GitHub Actions CI/CD.'
    ],
    tags: ['AI Agents', 'LangGraph', 'LLMs', 'FastAPI', 'WebSockets', 'DBSCAN', 'AWS ECS'],
    images: [] // e.g. 'images/quoting-01.png'
  },
  {
    id: 'fieldops-agentic-rag',
    title: 'Field Tech Copilot',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    ownership: 'Solo, end to end',
    year: '2025',
    summary: 'Agentic RAG assistant that answers technicians\' installation questions from 1,600+ vendor manuals for 200+ field technicians, cutting wrong answers from 26% to 11% and reaching 99% vendor-inference accuracy.',
    overview: [
      'Designed and built solo, this production AI assistant is used by 200+ field technicians. It gives them instant, step-by-step installation guidance grounded in official vendor documentation, complete with the relevant diagrams. It serves a web chat and a mobile app from the same backend, so a conversation started on one continues on the other.',
      'Behind it is an agentic RAG pipeline. A ReAct-style agent reasons through each question and chooses its tools: semantic search, metadata-filtered search, query decomposition, and answer self-verification. A query-enhancement step resolves technician slang, typos, and bare model codes to the right vendor and device, and the agent asks a clarifying question only when the request is genuinely ambiguous. Images are selected from their exact position in the retrieved text, so every diagram shown matches the step it illustrates.',
      'The knowledge base is built by an automated ingestion pipeline that extracts text and images from PDF, DOCX, and Excel manuals, tags each chunk with LLM-generated metadata, validates those tags against the source documents, and embeds them into Qdrant. A React admin console lets the team add and remove documents with zero-downtime rebuilds: the new index is built and verified in a staging collection before it goes live.',
      'Quality is tracked with an automated evaluation harness: a 144-question benchmark covering technician slang, typos, ambiguous requests, and cross-vendor traps, scored by deterministic checks plus an LLM-as-judge. Iterating against it raised usable answers from 74% to 89% and cut wrong answers by more than half.'
    ],
    highlights: [
      'Built solo and used in production by 200+ field technicians.',
      'ReAct-style agentic RAG with tool calling, query decomposition, and self-verification on Gemini 2.5 Flash and GPT-4o.',
      'Qdrant knowledge base built from 1,600+ vendor documents, with gte-multilingual embeddings and optional cross-encoder reranking.',
      'LLM-as-judge evaluation harness: wrong answers 26% → 11%, usable answers 74% → 89%, clarification accuracy 67% → 97%.',
      '99% vendor-inference accuracy and 96–99% correct source attribution on the 144-question benchmark.',
      'Answers 85% more questions directly instead of falling back to a clarification menu, even with slang and misspelled model codes.',
      'React and TypeScript admin console for document management, with zero-downtime staged index rebuilds.',
      'Chainlit chat with Google Workspace SSO and Postgres-backed history shared between web and mobile.',
      'Three services on AWS ECS Fargate with Terraform, RDS, S3, GitHub Actions CI/CD, Sentry, and 640+ automated tests.'
    ],
    tags: ['Agentic RAG', 'AI Agents', 'Qdrant', 'LLMs', 'LLM-as-Judge', 'FastAPI', 'React', 'AWS ECS'],
    images: []
  },
  {
    id: 'formio-field-data',
    title: 'Smart Field Forms',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    ownership: 'Team project',
    year: '2025',
    summary: 'Offline-ready inspection forms used by 200+ field technicians inside a mobile app, with a custom SDK that gives them the phone\'s camera, GPS, and barcode scanner, and an AI service that reads VINs from photos and flags blurry images in real time.',
    overview: [
      'More than 200 field technicians complete every installation record on their phones, so the forms had to feel native. The forms are built in Form.io and rendered through a Next.js app that runs inside the company\'s React Native mobile app as a WebView. Built as part of a team, with ownership of the Device Bridge SDK, the custom components, the forms themselves, and the AI VIN extraction API.',
      'A web page inside a WebView cannot reach the phone\'s hardware on its own, so a custom TypeScript Device Bridge SDK lets the form talk to the mobile app. Through it, forms open the native camera, read GPS location, scan barcodes, and save drafts, with typed errors and timeouts so a slow device never freezes the form. The SDK is released as a versioned package with automated tests.',
      'On top of the SDK sit custom Form.io components tailored to field work: a GPS capture with accuracy warnings, native barcode and VIN scanners, photo upload with automatic retry, and a review step that blocks submission until every photo has finished uploading. Scan fields validate IMEI numbers and 17-character VINs as they are entered, and duplicate serial numbers are flagged instantly.',
      'The forms work offline. Progress is saved as a draft on the device as the technician works and restored exactly when the form reopens, so a dropped signal or a closed app never loses data; connectivity is checked before submitting.',
      'An AI-powered VIN extraction API reads the vehicle identification number straight from a photo and reports when the image is too blurry to use. It runs live in the form: technicians are warned immediately if the VIN or serial number they typed does not match the photo, or if they need to retake a blurry picture. Because these photos are also used for billing, catching errors on site prevents rework and billing disputes later.'
    ],
    highlights: [
      'Used by 200+ field technicians; built as part of a team.',
      'Device Bridge SDK in TypeScript connecting WebView forms to the mobile app\'s camera, GPS, barcode scanner, and drafts.',
      'Custom Form.io components built for field needs: GPS capture, barcode and VIN scanning, photo upload with retry, and a pre-submit review step.',
      'Offline-first design with automatic draft saving and reliable restore, so no work is lost without signal.',
      'AI VIN extraction API that reads VINs from photos and detects blurry images, live in production.',
      'Real-time validation of VINs, IMEI numbers, and duplicate serial numbers, reducing billing errors caused by bad data or unusable photos.',
      'Next.js renderer with 7 cached Airtable lookup APIs for hardware, customers, and scheduled installs.'
    ],
    tags: ['Form.io', 'TypeScript SDK', 'React Native WebView', 'Next.js', 'AI Vision', 'Offline-First'],
    images: [] // e.g. 'images/formio-01.png'
  },
  {
    id: 'llm-extraction-pipeline',
    title: 'AI Spreadsheet Extractor',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    ownership: 'Solo, end to end',
    year: '2025',
    summary: 'Asynchronous LLM-powered Excel extraction that turns around 10 new spreadsheets every week into clean records, with jobs flowing through RabbitMQ to scalable Python workers.',
    overview: [
      'An automated extraction pipeline that uses LLMs to parse and interpret structured data from Excel files, turning messy spreadsheets into clean, usable records.',
      'Jobs flow through a RabbitMQ message queue and are handled by Python workers, so processing scales asynchronously instead of blocking on each document.'
    ],
    highlights: [
      'Processes around 10 new Excel files every week with no manual data entry.',
      'LLM-based parsing and interpretation of structured Excel data.',
      'RabbitMQ message queue with Python workers for scalable asynchronous job handling.'
    ],
    tags: ['LLMs', 'RabbitMQ', 'Python', 'Excel'],
    images: []
  },
  {
    id: 'technician-field-app',
    title: 'Technician Job App',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    year: '2025',
    summary: 'AppSheet app used by 200 field technicians to pick a job on a map and log completed work straight into Airtable.',
    overview: [
      'An AppSheet app used by 200 field technicians: jobs appear on a map, the technician selects the one they\'re at, and records what they\'ve done on site. The app reads from and writes back to Airtable, so the office sees field updates as they land.',
      'It also runs image OCR, extracting text automatically from photos technicians upload in the field, so paperwork turns into structured data without anyone retyping it.'
    ],
    highlights: [
      'Used by 200 field technicians to find jobs and log completed work.',
      'Map-based job selection: technicians pick their job from a map and log completed work on site.',
      'Two-way Airtable connection for reading and writing operational data.',
      'Image OCR for extracting text from photos uploaded in the field.'
    ],
    tags: ['AppSheet', 'Airtable', 'Maps', 'OCR'],
    images: [] // e.g. 'images/technician-app-01.png'
  },
  {
    id: 'workflow-automations',
    title: 'Inbox Automation Bots',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    year: '2025',
    summary: 'Email-triggered N8N and Zapier automations that read mail, summarize Google Drive files into new Docs, and scrape housing sites to match and reply with the right property.',
    overview: [
      'A suite of automations built in N8N and Zapier that runs on email triggers: workflows read incoming mail, pull the relevant data from Google Drive, summarize it, and write the results into newly created Google Docs, with no human in the loop.',
      'The most involved one is a housing-search automation. Triggered by an incoming email, it reads the request, scrapes housing websites like Airbnb and Furnished Finder, finds the exact property matching what the user needs, and emails them back with the result.'
    ],
    highlights: [
      'Email-triggered workflows that read incoming mail and act on it automatically.',
      'Google Drive integration that reads files, summarizes their contents, and creates new Google Docs with the output.',
      'Housing-search automation that scrapes listings from sites like Airbnb and Furnished Finder.',
      'Matches the exact property to the user\'s requirements and emails them back automatically.'
    ],
    tags: ['N8N', 'Zapier', 'Gmail', 'Google Drive', 'Web Scraping'],
    images: [] // e.g. 'images/automations-01.png'
  },
  {
    id: 'aws-data-infra',
    title: 'Real-Time AWS Analytics',
    company: 'CodefyU',
    role: 'Senior Data Scientist',
    period: 'Jun 2025 – Present',
    year: '2025',
    summary: 'Zero-ETL analytics from RDS to Redshift and proactive cost guardrails with AWS Budgets.',
    overview: [
      'The data backbone: AWS RDS (PostgreSQL) connected to Redshift through Zero-ETL integration, enabling near real-time analytics without maintaining traditional ETL infrastructure.',
      'Cloud spend is managed proactively through AWS Budgets, with automated thresholds and alert systems that track infrastructure costs and keep resource allocation optimized.'
    ],
    highlights: [
      'AWS RDS (PostgreSQL) to Redshift Zero-ETL integration for near real-time analytics.',
      'AWS Budgets with automated thresholds and alert systems for infrastructure cost control.'
    ],
    tags: ['AWS', 'Redshift', 'Zero-ETL', 'AWS Budgets'],
    images: []
  },
  {
    id: 'pid-digitization',
    title: 'Engineering Drawing Digitizer',
    company: 'Graphic Weave',
    role: 'Data Scientist',
    period: 'Sep 2023 – Jun 2025',
    ownership: 'Solo, end to end',
    year: '2023–25',
    summary: 'End-to-end computer-vision system that digitizes piping & instrumentation diagrams: YOLO detection at 91% accuracy, OCR, and a custom pixel-traversal linker.',
    overview: [
      'An end-to-end system that digitizes piping and instrumentation diagrams (P&IDs) for HAZOP safety analysis. YOLO handles symbol detection at 91% accuracy, ResNet and ConvNeXt models classify detected components, and OCR extracts the surrounding text.',
      'A custom pixel-traversal algorithm follows the drawn lines to map which equipment connects to which instruments, turning a static engineering drawing into a structured, queryable graph. Models were deployed behind a Flask backend with MongoDB and MinIO handling metadata and image storage.'
    ],
    highlights: [
      'YOLO-based symbol detection at 91% accuracy.',
      'ResNet / ConvNeXt classification and OCR for text extraction.',
      'Custom pixel-traversal algorithm mapping equipment-instrument links.',
      'Flask deployment with MongoDB and MinIO for metadata and image storage.'
    ],
    tags: ['YOLO', 'ResNet', 'ConvNeXt', 'OCR', 'Flask'],
    images: [] // e.g. 'images/pid-01.png'
  },
  {
    id: 'scenario-generator',
    title: 'Emergency Drill Generator',
    company: 'Graphic Weave',
    role: 'Data Scientist',
    period: 'Sep 2023 – Jun 2025',
    ownership: 'Solo, end to end',
    year: '2023–25',
    summary: 'FastAPI microservice that auto-generates emergency scenarios from facility documents with LLMs, integrated into a NestJS backend.',
    overview: [
      'A FastAPI microservice that uses LLMs to auto-generate emergency scenarios from facility documents and produce detailed performance reports, turning static documentation into actionable safety planning material.',
      'The Python microservice was integrated with a NestJS backend, implementing REST APIs, WebSocket support, and scheduled tasks via cron jobs so generated scenarios flow into the wider product.'
    ],
    highlights: [
      'LLM-driven generation of emergency scenarios from facility documents.',
      'Detailed performance report generation.',
      'Integration with a NestJS backend: REST APIs, WebSockets, and cron-scheduled tasks.'
    ],
    tags: ['FastAPI', 'LLMs', 'NestJS', 'WebSockets'],
    images: []
  },
  {
    id: 'nl-to-sql',
    title: 'Text-to-SQL Agent',
    company: 'Graphic Weave',
    role: 'Data Scientist',
    period: 'Sep 2023 – Jun 2025',
    ownership: 'Solo, end to end',
    year: '2023–25',
    summary: 'LLM-driven natural-language-to-SQL agent with guardrails against data manipulation and dynamic tabular, textual, or graphical output.',
    overview: [
      'An LLM-driven agent that translates natural-language questions into SQL, with guardrails that block data-manipulation queries so users can only read, never write.',
      'The agent inspects query intent and responds in the most useful shape: dynamic tabular results, plain-text answers, or generated charts. Non-technical users get analytics without writing a line of SQL.'
    ],
    highlights: [
      'Natural-language-to-SQL translation driven by LLMs.',
      'Guardrails preventing data-manipulation queries.',
      'Dynamic tabular, textual, and graphical outputs based on query intent.'
    ],
    tags: ['LLMs', 'SQL', 'Guardrails', 'Analytics'],
    images: []
  },
  {
    id: 'spicedb-rebac',
    title: 'Access Control System',
    company: 'Graphic Weave',
    role: 'Data Scientist',
    period: 'Sep 2023 – Jun 2025',
    year: '2023–25',
    summary: 'Zanzibar-style relationship-based access control enforced across services with SpiceDB.',
    overview: [
      'Authorization for a multi-service product, implemented Zanzibar-style with SpiceDB: permissions are modeled as relationships between users, resources, and roles rather than static rules.',
      'The result is Relationship-Based Access Control (ReBAC) enforced consistently across services: fine-grained, auditable, and able to answer "who can do what" at any point in the graph.'
    ],
    highlights: [
      'Zanzibar-style authorization model built on SpiceDB.',
      'Relationship-Based Access Control (ReBAC) enforced across services.'
    ],
    tags: ['SpiceDB', 'ReBAC', 'Authorization', 'Microservices'],
    images: []
  }
];

const getProjectById = (id) => PROJECTS.find((p) => p.id === id);
const getProjectIndex = (id) => PROJECTS.findIndex((p) => p.id === id);
const pad2 = (n) => String(n).padStart(2, '0');
