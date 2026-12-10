// Project content. Edit freely.
const GITHUB = "https://github.com/";
const IMG = "assets/img/project/";

const projectData = [
  {
    title: "Elephant Detection & Deterrent",
    kind: "Edge computer vision",
    text: "Spots elephants in real time, day and night, and triggers a non-lethal deterrent. Runs on a Raspberry Pi with a Flask backend and a Flutter app for remote alerts. 99.5% precision with YOLOv11. Co-authored a paper on it, now under review.",
    stack: "YOLOv11, Flask, Flutter, Raspberry Pi",
    image: IMG + "elephant-detection.png",
    github: GITHUB + "sandipkatel/Intelligent-Elephant-Detection-and-Deterrent-System",
  },
  {
    title: "InfoSec QnA Assistant",
    kind: "RAG assistant",
    badge: "Hackathon winner",
    text: "Helps security teams answer compliance questionnaires and ad-hoc questions from one knowledge base. Batch mode suggests answers with confidence scores and citations; chat mode gives short, reference-backed replies. Hybrid semantic search runs over CSV Q&A pairs and PDF policies.",
    stack: "LLaMA 3.2, LangChain, FAISS, Django, Next.js",
    image: IMG + "infosec-qna.png",
    ytlink: "https://www.youtube.com/watch?v=-T9_mN8g5aE&feature=youtu.be",
    github: GITHUB + "sandipkatel/Unified-InfoSec-QnA-Assistant",
  },
  {
    title: "Sales Bot",
    kind: "Agentic AI",
    text: "An AI sales agent that routes each question to the right organisation or branch knowledge base, captures leads through conversation, and books appointments in Google Calendar with an email confirmation.",
    stack: "LangGraph, Pinecone, MongoDB, Redis, FastAPI, Next.js",
    image: IMG + "sales-bot.png",
    ytlink: "https://www.youtube.com/watch?v=3g0r6k1J7xM",
    github: GITHUB + "sandipkatel/SalesBot",
  },
  {
    title: "CoughGuard: TB Screening Console",
    kind: "Computer vision and audio",
    text: "A multi-modal tuberculosis screening app that combines chest X-ray analysis, with Grad-CAM explanations, and cough-audio analysis to support faster triage.",
    stack: "YAMNet, ResNet-18, Grad-CAM",
    ytlink: "https://youtu.be/Fhcfcr2OP_E?si=7GnKTzu1DZLgnVhn",
    github: GITHUB + "sandipkatel/coughguard",
  },
  {
    title: "Bedtime Story Generator",
    kind: "Fine-tuned LLM",
    badge: "Hackathon winner",
    text: "Turns a simple prompt (a character, an object or a theme) into a personalised bedtime story. LLaMA 3.1 fine-tuned on a moral stories dataset keeps the stories child-friendly, with voice narration and small interactive games. Works on mobile and desktop.",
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