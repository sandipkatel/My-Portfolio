// Project content. Edit freely.
//   image:  file inside assets/img/project/  (if the file is missing, a generated placeholder is shown)
//   github: link to the repository           (leave "" to hide the GitHub icon)
const GITHUB = "https://github.com/";
const IMG = "assets/img/project/";

const projectData = [
  {
    title: "Elephant Detection & Deterrent",
    kind: "Edge computer vision",
    text: "Spots elephants in real time, day and night, and triggers a deterrent. Runs on a Raspberry Pi with a Flask backend and a Flutter app for remote alerts. 99.5% precision with YOLOv11. Co-authored a paper on it, now under review.",
    stack: "YOLOv11, Flask, Flutter, Raspberry Pi",
    image: IMG + "elephant-detection.png",
    github: GITHUB + "sandipkatel/Intelligent-Elephant-Detection-and-Deterrent-System",
  },
  {
    title: "InfoSec QnA Assistant",
    kind: "RAG assistant",
    text: "Answers cybersecurity teams' questions from internal policy documents. Covers vector ingestion, retrieval and response generation, behind a secure query interface for compliance work.",
    // Content from ReadMe of the project repository: 
    // A full-stack RAG based AI-powered National Hackathon winning project to help InfoSec teams efficiently handle security questionnaires and ad-hoc compliance queries using a unified knowledge base.

    // Problem Statement
    // Security and compliance teams need faster, smarter tools to:

    // Batch Mode – Automatically suggest answers (with confidence and citations) to uploaded questionnaires.
    // Conversational Mode – Respond to ad-hoc security/compliance questions via chat, referencing internal policies and knowledge sources.
    // This project uses Next.js (frontend), Django (backend), and LLMs with FAISS-based hybrid retrieval to meet those needs.

    // Features
    // Hybrid Semantic Search using HuggingFace Embeddings + FAISS over CSV (QnA pairs) and PDF (policies).
    // Batch Mode: Upload a questionnaire, get suggested answers with confidence scores and citations.
    // Conversational Mode: Real-time chat to ask compliance questions, get brief, reference-backed answers.
    // Unified Knowledge Base powering both modes (KL, documents, policies).
    // LLM-Driven Answering using context-aware prompts tailored by source type (CSV vs PDF).
    // Frontend: Next.js (TypeScript, Tailwind, React Query)
    // Backend: Django (REST API)
    // Vector Search: FAISS + SentenceTransformers (all-MiniLM-L6-v2)
    // LLM Interface: Ollama (llama3.2:latest) via LangChain
    stack: "LLaMA 3.2, FastAPI, React",
    image: IMG + "infosec-qna.png",
    ytlink: "https://www.youtube.com/watch?v=-T9_mN8g5aE&feature=youtu.be",
    github: GITHUB + "sandipkatel/Unified-InfoSec-QnA-Assistant",
  },
  {
    title: "Sales Bot",
    kind: "Langraph agent",
    text: "An AI-powered office marketing assistant that generates leads, drafts emails and schedules meetings. Uses Langraph to chain together multiple LLMs for different tasks.",
    // Content from ReadMe of the project repository:
    // AI sales agent that routes queries to the right org/branch knowledge base, captures leads conversationally, and manages bookings via Google Calendar with email confirmation. You can find the demo here.

    // Stack
    // LangGraph - conversation state machine
    // LangChain + Gemini / Ollama - LLM calls
    // Pinecone - vector KB, namespaced per org/branch
    // MongoDB - lead storage
    // Redis - session state + caching
    // Google Calendar API - appointment management
    // FastAPI (backend) + Next.js (frontend)
    // Docker Compose - local orchestration
    stack: "Langraph, Pinecone, FastAPI, Redis",
    image: IMG + "sales-bot.png",
    ytlink: "https://www.youtube.com/watch?v=3g0r6k1J7xM",
    github: GITHUB + "sandipkatel/SalesBot",
  },
  {
    title: "CoughGuard - TB Screening Console",
    kind: "Computer vision & Voice Analysis",
    text: "CoughGuard is a multi-modal tuberculosis screening app that combines chest X-ray analysis with with explanability and cough-audio analysis to support faster triage.",
    stack: "YAMNet, ResNet - 18, Grad-CAM",
    ytlink: "https://youtu.be/Fhcfcr2OP_E?si=7GnKTzu1DZLgnVhn",
    github: GITHUB + "sandipkatel/coughguard",
  },
  {
    title: "Bedtime Story Generator",
    kind: "Fine-tuned LLM",
    text: "LLaMA 3.1 fine-tuned on a moral stories dataset so the output suits children. Adds voice narration and small interactive games.",
    // Content from ReadMe of the project repository:
    //Welcome to the Kids Story Generator ( A hackathon winning project)! This project, developed for the Hack-a-Week 2025 event, aims to create fun, engaging, and personalized bedtime stories for children based on simple prompts provided by users.

    // Overview
    // The Kids Story Generator allows users to input prompts (e.g., a character, object, or theme) to generate customized, delightful stories for children. It leverages modern web technologies to ensure an interactive and enjoyable experience for both kids and parents.

    // Key Features
    // Personalized Stories: Create unique stories based on your child's favorite themes or characters.
    // Engaging Plotlines: Fun and educational content designed to stimulate creativity.
    // Kid-Friendly Interface: Simple and intuitive navigation for young users.
    // Responsive Design: Fully optimized for mobile and desktop devices.
    stack: "LLaMA 3.1, fine-tuning, voice synthesis",
    image: IMG + "bedtime-story.png",
    github: GITHUB + "SijanJ/Kids_story_generator",
  },
  {
    title: "Doodle Art",
    kind: "Generative AI web app",
    text: "Turns hand-drawn sketches into stylized images with a Pix2Pix conditional GAN, served in a web app with real-time inference.",
    stack: "cGAN, Pix2Pix, Next.js",
    github: GITHUB + "sandipkatel/Doodle-Art-Sketch-to-Artwork-Converter",
  },
  {
    title: "Handwritten Math Solver",
    kind: "Computer vision",
    text: "Reads handwritten expressions with TrOCR, solves them with SymPy and renders step-by-step solutions in LaTeX.",
    stack: "TrOCR, SymPy, LaTeX",
    github: GITHUB + "sandipkatel/handwritten-mathematical-problem-solver",
  },
];