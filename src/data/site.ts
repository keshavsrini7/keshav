// Everything about you lives here. The pages read from this file.

export const site = {
  name: 'Keshav Srinivasan',
  role: 'Senior AI/ML Engineer',
  location: 'Chennai',
  timezone: 'Asia/Kolkata',
  email: 'aisolutions.keshav@gmail.com',
  resume: 'Keshav_Srinivasan_Resume.pdf',
  available: true,
  availability: 'Open to selective consulting, startup advisory and technical mentorship',
  intro: 'Senior AI/ML Engineer architecting and training SLMs and LLMs, retrieval-augmented and agentic systems, and NLP and computer-vision pipelines. I own the full lifecycle — corpus curation, parameter-efficient fine-tuning with LoRA and QLoRA, rubric-driven evaluation — and ship models to air-gapped, container-orchestrated production. Contributed to Anthropic’s Opus and Sonnet models through training and evaluation work at Turing.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/keshav-srini' },
    { label: 'GitHub', href: 'https://github.com/keshavsrini' },
    { label: 'Email', href: 'mailto:aisolutions.keshav@gmail.com' },
  ],
  marquee: [
    'SLM & LLM training',
    'LoRA · QLoRA · PEFT',
    'RAG & hybrid retrieval',
    'Agentic AI & tool calling',
    'NLP & computer vision',
    'Full-stack AI platforms',
    'MLOps & DevOps',
    'Air-gapped inference',
  ],
}

export const highlight = {
  kicker: 'Frontier model contribution',
  title: 'Contributed to Anthropic’s Opus and Sonnet models',
  detail: 'Through large-language-model training, fine-tuning data and evaluation work at Turing, 2024–2025.',
}

export interface Project {
  slug: string
  title: string
  context: string
  category: string
  accent: string
  hook: string
  summary: string
  role: string[]
  stack: string[]
  link?: string
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'quality-inspection',
    title: 'AI Quality Inspection',
    context: 'Applied AI project',
    category: 'Computer Vision',
    accent: '#38bdf8',
    hook: '0.97 confidence. Zero manual eyeballs.',
    summary: 'A convolutional computer-vision pipeline that learns defect representations from product imagery and flags anomalies on the line at a calibrated 0.97 confidence threshold.',
    role: ['CNN training', 'Image augmentation', 'Calibrated inference', 'Evaluation'],
    stack: ['TensorFlow', 'OpenCV', 'Python', 'CNNs', 'Transfer learning'],
    body: [
      'Manual inspection does not scale with production volume. This project automates visual quality control with a convolutional neural network trained on labelled product imagery to detect surface defects before parts leave the line.',
      'I built the pipeline end to end: dataset curation, augmentation and normalisation, transfer-learning-based training in TensorFlow, deterministic image handling in OpenCV, and evaluation on a held-out set. The detector separates conforming from defective parts at a confidence threshold calibrated for the line.',
      'The work spans the full model lifecycle — data, training, evaluation and inference — the same discipline I bring to language models and agentic systems in production.',
    ],
    size: 'large',
  },
  {
    slug: 'drdo-imaging',
    title: 'DRDO Imaging',
    context: 'DRDO-related work',
    category: 'Computer Vision',
    accent: '#818cf8',
    hook: 'Raw frames in. Actionable intelligence out.',
    summary: 'Defence-grade imaging capabilities — object detection, OCR, digital zooming and panorama stitching — built to run inside restricted, on-premises networks.',
    role: ['Object detection', 'OCR', 'Image processing'],
    stack: ['OpenCV', 'Python', 'Object detection', 'OCR', 'Feature matching · homography'],
    body: [
      'Contributed to DRDO-related computer-vision work that converts raw imagery into usable intelligence for analysts.',
      'The scope covered four capabilities: object detection with bounding-box localisation, OCR with text extraction and layout reconstruction, digital zooming with detail-preserving enhancement, and panorama stitching with feature matching and homography alignment to merge overlapping frames into one wide view.',
      'Each capability was built with OpenCV and Python, tuned for restricted on-premises environments where imagery never leaves the network.',
    ],
    size: 'small',
  },
  {
    slug: 'agv',
    title: 'AGV with AI & PID',
    context: 'Mechatronics project',
    category: 'Robotics · Edge AI',
    accent: '#fb923c',
    hook: 'Autonomous navigation. Tuned to the millimetre.',
    summary: 'An autonomous guided vehicle fusing AI path planning with a tuned PID loop and sensor feedback for precise, stable movement on the factory floor.',
    role: ['Control systems', 'Path planning', 'Embedded integration'],
    stack: ['PID control', 'Path planning', 'Sensor fusion', 'Embedded C'],
    body: [
      'An autonomous guided vehicle has to decide where to go and move there smoothly. This project brought both into one system.',
      'I designed navigation logic that uses AI-based path planning for route decisions and a tuned PID loop for motor velocity, heading correction and drift rejection from sensor feedback.',
      'It was my first full integration of computer vision, control theory and embedded hardware, and it shaped how I approach AI systems: models matter most when they act reliably in the physical world.',
    ],
    size: 'small',
  },
  {
    slug: 'ayavat',
    title: 'AYAVAT',
    context: 'Athrv Cloud',
    category: 'Generative AI · RAG',
    accent: '#34d399',
    hook: 'An air-gapped LLM. 25% fewer false alarms.',
    summary: 'An air-gapped AI cybersecurity engine built on locally hosted open-weight LLMs, adapted with LoRA and QLoRA and grounded in dense retrieval over offline threat intelligence.',
    role: ['LLM adaptation', 'Parameter-efficient fine-tuning', 'Dense retrieval', 'Offline deployment'],
    stack: ['Hugging Face Transformers', 'LoRA / QLoRA', 'PEFT', 'FAISS', 'Sentence-transformers', 'Docker'],
    body: [
      'Security teams work with telemetry that cannot leave their perimeter. AYAVAT is an in-house AI cybersecurity engine that runs inside that boundary, using locally hosted open-weight language models for vulnerability and threat analysis.',
      'I built the adaptation and retrieval stack: parameter-efficient fine-tuning with LoRA and QLoRA, FAISS-backed dense vector retrieval over an offline threat-intelligence corpus, and locally hosted sentence-transformer embeddings. The model was domain-adapted with instruction tuning — not deployed as a generic chatbot.',
      'The offline threat-intelligence refinement workflow reported a 25% reduction in false positives. Training and inference run in Docker containers for reproducible deployment on air-gapped, standalone and on-premises systems.',
    ],
    size: 'large',
  },
  {
    slug: 'unit-test-generation',
    title: 'Unit-Test Generator',
    context: 'Athrv Cloud',
    category: 'Generative AI · Code Intelligence',
    accent: '#fbbf24',
    hook: 'Embedded C++ tests on autopilot. +35% coverage.',
    summary: 'A code-LLM workflow that generates unit tests for embedded C/C++ inside offline CI/CD pipelines, with retrieval-grounded context and a reported 35% lift in code coverage.',
    role: ['Code LLM engineering', 'Retrieval-augmented generation', 'CI/CD integration', 'Coverage analysis'],
    stack: ['Code LLMs', 'RAG', 'Embeddings', 'C / C++', 'CI/CD', 'Docker'],
    body: [
      'Embedded C and C++ is costly to test and riskier to get wrong. This workflow uses code-focused language models, grounded with retrieval over the repository’s headers, interfaces and test conventions, to write unit tests that compile against real signatures — without sending source code to an external service.',
      'I built the retrieval and generation pipeline so it runs where the code lives: on-premises, inside the build. Generated tests pass the same static analysis, lint and CI/CD quality gates as hand-written code.',
      'The workflow reported a 35% increase in code coverage and cut the manual effort needed to keep embedded modules tested.',
    ],
    size: 'small',
  },
  {
    slug: 'agentic-copilot',
    title: 'Agentic AI Copilot',
    context: 'Athrv Cloud · R&D',
    category: 'Agentic AI · Agents',
    accent: '#a78bfa',
    hook: 'It does not just answer. It plans, calls tools and ships the work.',
    summary: 'A multi-agent orchestration layer that decomposes requests into plans, calls tools across enterprise systems and grounds every step in retrieval-augmented context.',
    role: ['Agent architecture', 'Tool orchestration', 'RAG grounding', 'Guardrails'],
    stack: ['Tool / function calling', 'Planner–executor agents', 'RAG', 'Vector store', 'FastAPI', 'Structured outputs'],
    body: [
      'Assistants that only answer questions leave the work undone. This system is an agentic layer that decomposes a request into a plan, selects tools and executes multi-step workflows with retrieval-grounded context at every step.',
      'I designed the orchestration graph: a planner–executor loop with tool and function calling, short-term and episodic memory, retrieval over dense vector indexes, and structured outputs validated against schemas before any action runs. Guardrails cover permission scopes, loop limits, human-in-the-loop checkpoints and full trace logging of every tool call.',
      'The result is a copilot that can triage, query, draft and act inside the workflow — with deterministic fallbacks when confidence drops — instead of a chat box bolted onto a product.',
    ],
    size: 'small',
  },
  {
    slug: 'llm-evaluation',
    title: 'LLM Training & Evaluation',
    context: 'Research and industry',
    category: 'LLM Training · Evaluation',
    accent: '#f472b6',
    hook: 'What separates a demo model from a frontier model?',
    summary: 'End-to-end training and evaluation for SLMs and LLMs: corpus curation, supervised fine-tuning, rubric-driven evaluation harnesses and failure-mode analysis.',
    role: ['Model training', 'Evaluation design', 'Error analysis'],
    stack: ['Python', 'PyTorch', 'Hugging Face', 'LoRA / QLoRA', 'Eval harnesses', 'Rubric scoring'],
    body: [
      'Model quality is decided across the full lifecycle: the corpus it learns from, the training and fine-tuning method, and the rigour of its evaluation. I work across all three for SLMs and LLMs.',
      'I curate pretraining and instruction corpora, run supervised fine-tuning and preference optimisation for reasoning and code generation, and score outputs with rubric-driven evals for accuracy, coherence, calibration and prompt sensitivity. The same harness exposes hallucination patterns and failure modes before a model reaches users.',
      'At Turing I contributed to Anthropic’s Opus and Sonnet models through training and evaluation work. I apply the same discipline to benchmark locally hosted and domain-adapted models before they reach production.',
    ],
    size: 'large',
  },
  {
    slug: 'nlp-docs',
    title: 'NLP Document Intelligence',
    context: 'Applied NLP project',
    category: 'NLP · Retrieval',
    accent: '#60a5fa',
    hook: 'Locked PDFs in. Cited, structured answers out.',
    summary: 'An NLP pipeline that parses unstructured documents, extracts entities and relations, and answers questions through hybrid retrieval-augmented generation with reranking.',
    role: ['NLP engineering', 'Information extraction', 'Hybrid retrieval', 'Evaluation'],
    stack: ['Named-entity recognition', 'Embeddings', 'Hybrid search · BM25 + dense', 'Cross-encoder reranking', 'Hugging Face'],
    body: [
      'Most enterprise knowledge sits locked in unstructured documents. This pipeline turns them into structured, queryable intelligence: layout-aware parsing, tokenisation and normalisation, named-entity recognition, relation extraction and abstractive summarisation.',
      'Retrieval pairs sparse BM25 lexical search with dense embedding search over a vector index, then reranks the fused candidates with a cross-encoder before the generator answers with citations. Chunking strategies, overlap and metadata filters are tuned per document type.',
      'I evaluated the pipeline on holdout question sets for answer faithfulness, groundedness and retrieval recall — the metrics that decide whether a retrieval-augmented system is trustworthy in production.',
    ],
    size: 'small',
  },
  {
    slug: 'fullstack-platform',
    title: 'Full-Stack AI Platform',
    context: 'Athrv Cloud',
    category: 'Full-Stack · MLOps',
    accent: '#2dd4bf',
    hook: 'React to model registry — one deployable, observable stack.',
    summary: 'An end-to-end platform — React front end, FastAPI services, vector store and model gateway — with containerised CI/CD, observability and automated rollback for every release.',
    role: ['Full-stack architecture', 'MLOps', 'DevOps', 'API design'],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'GitHub Actions'],
    body: [
      'A model is a small part of a product. This platform is the rest of it: a typed React front end, FastAPI and REST services, PostgreSQL persistence, Redis-backed job queues, and an inference gateway that fronts the hosted models.',
      'I owned the full stack and the delivery pipeline: container images per service, infrastructure-as-code templates, Kubernetes deployments with health probes and autoscaling, GitHub Actions CI that gates on tests and model evals, and blue-green rollout with automated rollback.',
      'MLOps is wired in from the start: experiment and model-version tracking, dataset lineage, drift and latency telemetry on dashboards, alerting on error-rate spikes, and scheduled retraining jobs. The whole platform ships as one reproducible stack for on-premises and air-gapped installs.',
    ],
    size: 'small',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const services = [
  {
    title: 'SLMs, LLMs & foundation-model training',
    body: 'End-to-end model development: corpus curation and deduplication, pretraining-aware dataset design, supervised fine-tuning, preference tuning and parameter-efficient adaptation with LoRA and QLoRA. Includes contribution to Anthropic’s Opus and Sonnet models.',
  },
  {
    title: 'RAG & knowledge systems',
    body: 'Hybrid retrieval architectures that fuse sparse BM25 with dense vector search over FAISS indexes, cross-encoder reranking, citation-grounded generation and embedding pipelines tuned for domain corpora.',
  },
  {
    title: 'Agentic AI & autonomous workflows',
    body: 'Planner–executor agent graphs with tool and function calling, structured outputs, episodic memory, retrieval grounding, permission-scoped actions and human-in-the-loop guardrails with full trace logging.',
  },
  {
    title: 'NLP & computer vision',
    body: 'Named-entity recognition, classification, summarisation and OCR alongside object detection, segmentation, defect inspection and image enhancement with PyTorch, TensorFlow and OpenCV.',
  },
  {
    title: 'Full-stack AI platforms',
    body: 'React and TypeScript front ends on FastAPI and REST services, PostgreSQL and Redis persistence, vector stores and streaming inference gateways — designed, built and shipped as one product.',
  },
  {
    title: 'MLOps & DevOps',
    body: 'Containerised training and inference, Kubernetes deployments, infrastructure as code, CI/CD pipelines, model registries, experiment tracking, drift and latency observability, and blue-green rollouts on air-gapped infrastructure.',
  },
  {
    title: 'Startup advisory — funding to final product',
    body: 'Hands-on partnership beyond AI: positioning and investor narrative for funding, pre-sales engineering and proposal architecture, product scoping and roadmaps, pricing, client interaction and the path from prototype to shipped product.',
  },
]

export const skills = [
  {
    title: 'Generative AI, LLMs & agents',
    items: ['SLM and LLM development', 'Pretraining-aware dataset design', 'Supervised fine-tuning (SFT)', 'LoRA, QLoRA, PEFT', 'Preference tuning (RLHF / DPO)', 'RAG with hybrid retrieval', 'FAISS and vector indexes', 'Cross-encoder reranking', 'Tool and function calling', 'Multi-agent orchestration', 'Prompt and rubric design', 'Hallucination and failure-mode analysis'],
  },
  {
    title: 'NLP & computer vision',
    items: ['Named-entity recognition', 'Text classification and summarisation', 'OCR and document intelligence', 'Object detection', 'Image classification and segmentation', 'Defect detection and visual inspection', 'Digital zooming and panorama stitching', 'Image preprocessing and augmentation', 'OpenCV', 'TensorFlow', 'PyTorch', 'Hugging Face Transformers'],
  },
  {
    title: 'Machine learning & deep learning',
    items: ['Supervised and unsupervised learning', 'Self-supervised representation learning', 'Anomaly detection', 'Transfer learning', 'CNNs, RNNs, LSTMs and Transformers', 'Attention mechanisms and embeddings', 'Model benchmarking and error analysis', 'scikit-learn', 'NumPy', 'Pandas'],
  },
  {
    title: 'Full-stack engineering',
    items: ['React and TypeScript', 'FastAPI and REST APIs', 'PostgreSQL and Redis', 'Streaming inference gateways', 'Python', 'C / C++', 'JavaScript', 'SQL', 'Bash'],
  },
  {
    title: 'DevOps & MLOps',
    items: ['Docker and container orchestration', 'Kubernetes', 'Infrastructure as code', 'CI/CD pipelines', 'Model registry and experiment tracking', 'Data and model versioning', 'Drift, latency and error telemetry', 'Blue-green and canary rollouts', 'Air-gapped and on-premises deployment', 'Linux'],
  },
  {
    title: 'Data engineering',
    items: ['ETL and data pipelines', 'Corpus curation and deduplication', 'Structured data extraction', 'Vector embedding pipelines', 'Synthetic data generation', 'Data quality auditing', 'Pandas and NumPy', 'SQL'],
  },
]

export const results = [
  {
    value: '25%',
    label: 'fewer false positives',
    detail: 'reported in an offline threat-intelligence refinement workflow for AYAVAT',
  },
  {
    value: '35%',
    label: 'better code coverage',
    detail: 'reported from LLM-assisted unit-test generation for embedded C/C++',
  },
  {
    value: 'Opus & Sonnet',
    label: '— contributed to Anthropic’s frontier models',
    detail: 'Contributed to Anthropic’s Opus and Sonnet models through LLM training and evaluation work at Turing.',
  },
]

export const experience = [
  {
    period: 'Jan 2026 to now',
    title: 'Senior AI/ML Engineer, Athrv Cloud',
    detail: 'Lead AI/ML and LLM system development and give technical direction to three engineers. Architect and train SLMs and LLMs, retrieval-augmented and agentic systems, air-gapped inference stacks, and DRDO-related computer-vision work. Partner with founders across the company lifecycle — funding narratives, pre-sales architecture, product scoping and client interaction.',
  },
  {
    period: 'Jul 2025 to Jan 2026',
    title: 'AI/ML Engineer, Athrv Cloud',
    detail: 'Built LLM applications for cybersecurity analysis and code intelligence: parameter-efficient adaptation with LoRA and QLoRA, FAISS-backed retrieval, prompt and rubric design, evaluation harnesses and containerised offline deployment.',
  },
  {
    period: 'Nov 2024 to Jul 2025',
    title: 'LLM Trainer, Turing',
    detail: 'Contributed to Anthropic’s Opus and Sonnet models through training and evaluation. Ran supervised fine-tuning data work, rubric-driven evaluation and failure analysis for reasoning and code generation to improve response reliability.',
  },
  {
    period: 'Dec 2022 to Dec 2023',
    title: 'Research Assistant, Fleming College',
    detail: 'Integrated deep-learning models into IoT and automation systems, and ran real-time accuracy and latency benchmarks on embedded hardware.',
  },
  {
    period: 'Aug 2021 to Feb 2022',
    title: 'Digital Media Coordinator, Toppan Merrill',
    detail: 'Coordinated digital media and production workflows across teams in Chennai.',
  },
]

export const education = [
  {
    period: '2023 to 2024',
    title: 'Postgraduate Degree, Artificial Intelligence',
    detail: 'Georgian College, Barrie, Ontario, Canada',
  },
  {
    period: '2022 to 2023',
    title: 'Postgraduate Certificate, Mechatronics',
    detail: 'Fleming College, Peterborough, Ontario, Canada',
  },
  {
    period: '2016 to 2020',
    title: 'Bachelor of Engineering, Mechatronics Engineering',
    detail: 'Chennai Institute of Technology, Chennai, India',
  },
]
