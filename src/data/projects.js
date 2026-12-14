// Central projects data file — add a new object to `projects` to display a new card & case study.
// Required fields: title, description, tags (array).
// Optional fields (safe defaults applied automatically):
//   id, subtitle, category, status ("Completed" | "In Development" | "Planned"),
//   color (hex), github, demo, image, longDescription, problemStatement,
//   solutionOverview, architecture, features (array), roadmap (array).
//
// Quick template for adding a new project:
// {
//   title: "Project Name",
//   subtitle: "Short Tagline",
//   description: "1–2 sentence summary shown on the card.",
//   category: "Full Stack",
//   tags: ["React", "Node.js", "MongoDB"],
//   github: "https://github.com/akashbaraskar/repo-name",
//   demo: null,
//   color: "#6366f1",
// },

export const projects = [
  {
    id: 4,
    title: "AgileWise",
    subtitle: "AI-Assisted Agile Requirement Engineering Platform",
    description:
      "A full-stack MERN platform powered by server-side Google Gemini AI that converts unstructured stakeholder requirements into structured Epics, User Stories, Acceptance Criteria, Sprints, and Kanban workflows.",
    longDescription:
      "AgileWise streamlines the end-to-end Agile delivery lifecycle across a 10-stage workflow. Teams can ingest raw stakeholder prose, run AI-assisted ambiguity detection and MoSCoW prioritization, review and approve AI-proposed Epics, User Stories, and Given-When-Then Acceptance Criteria with human-in-the-loop governance, plan capacity-aware sprints, track tasks on a 5-column Kanban board, and monitor project health via analytics and an end-to-end Requirement Traceability Matrix (RTM).",
    category: "Full Stack",
    tags: ["React", "Node.js", "Express", "MongoDB", "Gemini AI", "Tailwind CSS"],
    problemStatement:
      "Stakeholder requirements often arrive as unstructured, ambiguous prose across meeting notes and emails, making manual translation into prioritized backlogs, testable acceptance criteria, and traceable sprint tasks slow and error-prone.",
    solutionOverview:
      "A decoupled MERN application combining server-side Google Gemini API orchestration, role-based access control (RBAC), human-in-the-loop approval gates, drag-and-drop Kanban execution, and real-time delivery analytics.",
    architecture:
      "Decoupled React + Vite SPA communicating via versioned JSON REST APIs (/api/v1) with a layered Express.js backend (Routes, Middleware, Zod Validators, Controllers, Services, and Mongoose Models) backed by MongoDB Atlas, JWT authentication, and server-side @google/genai orchestration.",
    roadmap: [
      "WebSocket push synchronization for real-time multi-user Kanban board updates",
      "Cross-domain HttpOnly cookie authentication with CSRF token support",
      "Redis-backed distributed rate limiting for horizontal backend scaling",
    ],
    features: [
      "Server-side Gemini AI requirement analysis & ambiguity detection",
      "Human-in-the-loop Epic, User Story & Acceptance Criteria generation",
      "MoSCoW backlog prioritization, Fibonacci sizing & sprint capacity planning",
      "5-column drag-and-drop Kanban board with QA verification & blocker tracking",
      "End-to-end Requirement Traceability Matrix (RTM) & burndown/velocity analytics",
      "Extensible RBAC (Project Owner, Product Owner, Developer, Stakeholder)",
    ],
    status: "In Development",
    github: "https://github.com/akashbaraskar/AgileWise",
    demo: null,
    image: null,
    color: "#06b6d4",
    featured: true,
  },
  {
    id: 1,
    title: "Krishi Setu",
    subtitle: "Smart Agricultural Advisory & Marketplace",
    description:
      "A smart agriculture platform designed to help farmers access agricultural information, market prices, and connect directly with buyers through a transparent digital marketplace.",
    longDescription:
      "Krishi Setu is designed to empower farmers with digital tools for better agricultural decision-making. The platform concept includes marketplace features that connect farmers directly with buyers, reducing intermediaries and improving income for rural agricultural communities.",
    category: "Full Stack",
    tags: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    problemStatement:
      "Smallholder farmers often lack direct access to fair buyers and transparent market prices, leaving them dependent on multiple layers of intermediaries who take substantial cuts from their margins.",
    solutionOverview:
      "A centralized web platform that provides crop advisory, fair market pricing updates, equipment sharing networks, and direct buyer-seller interaction channels powered by a scalable MERN stack.",
    architecture:
      "React SPA frontend communicating via JSON RESTful endpoints with an Express.js / Node.js backend. User authentication, crop inventory, and transaction records are persisted in MongoDB.",
    roadmap: [
      "Real-time chat between farmers and regional wholesale buyers",
      "Payment gateway integration (UPI / Razorpay)",
      "Weather-based automated crop health advisory alerts",
    ],
    features: [
      "Farmer and buyer registration portals",
      "Agricultural product marketplace & price discovery",
      "Equipment rental & tool-sharing listing",
      "Multilingual interface support for regional accessibility",
      "Agricultural information, season guides, and advisory section",
    ],
    status: "Completed",
    github: "https://github.com/akashbaraskar/Krishi-Setu",
    demo: null,
    image: null,
    color: "#22c55e",
    featured: true,
  },
  {
    id: 2,
    title: "Smart AI Vehicle Detection",
    subtitle: "Computer Vision & Object Detection System",
    description:
      "An AI and computer vision project focused on identifying and classifying vehicles in images or video streams using YOLO-based object detection models.",
    longDescription:
      "This project applies deep learning and computer vision techniques to detect vehicles in real-time. Built using YOLO (You Only Look Once) architecture, it processes image and video inputs to identify vehicle types with bounding box visualization.",
    category: "AI/ML",
    tags: ["Python", "YOLO", "OpenCV", "Computer Vision", "Deep Learning"],
    problemStatement:
      "Manual vehicle counting and traffic density analysis on busy intersections are labor-intensive, slow, and error-prone, requiring automated automated computer vision solutions.",
    solutionOverview:
      "A computer vision pipeline utilizing pretrained and fine-tuned YOLO weights with OpenCV for image preprocessing, frame extraction, and real-time inference.",
    architecture:
      "Python-driven pipeline using OpenCV for video capture and pre-processing, feeding frames into a YOLO neural network for tensor inference and bounding box drawing with class confidence scores.",
    roadmap: [
      "License plate recognition (ANPR) module",
      "Traffic flow density metric dashboard",
      "Edge device deployment optimization (Jetson Nano / Raspberry Pi)",
    ],
    features: [
      "Real-time vehicle detection in images and video streams",
      "YOLO architecture integration for high-accuracy object detection",
      "Bounding box visualization with confidence score indicators",
      "Support for multiple vehicle classes (cars, buses, bikes, trucks)",
      "Model training, validation, and evaluation pipeline",
    ],
    status: "Completed",
    github: "https://github.com/akashbaraskar/Vehicle-Detection-System",
    demo: null,
    image: null,
    color: "#6366f1",
    featured: true,
  },
  {
    id: 3,
    title: "PDF Summarizer & Document Assistant",
    subtitle: "AI-Powered Document Processing Tool",
    description:
      "A document assistant designed to extract useful information from PDF files and make long documents easier to understand through summarization and key-point extraction.",
    longDescription:
      "This tool helps users quickly digest lengthy PDF documents by extracting text, generating summaries, and enabling question-answering capabilities. Designed as a study assistant, it provides structured insights from academic papers, reports, and textbooks.",
    category: "AI/ML",
    tags: ["Python", "NLP", "PDF Processing", "LLM", "Text Extraction"],
    problemStatement:
      "Students and researchers face information overload when digesting lengthy research papers, documentation, and textbooks under strict deadlines.",
    solutionOverview:
      "A smart document assistant that ingests PDFs, parses structured text chunks, summarizes core arguments, and generates concise notes and conceptual question-answer pairs.",
    architecture:
      "Python backend using PDF parsing libraries (PyPDF/pdfplumber), chunking algorithms for handling large context windows, and NLP/LLM prompt chains for summarization and key concept extraction.",
    roadmap: [
      "Interactive multi-turn chat over multi-document collections",
      "Vector database indexing for semantic semantic retrieval (RAG)",
      "Export summaries to Markdown, PDF, or Notion",
    ],
    features: [
      "PDF text extraction, parsing, and cleaning",
      "Automatic multi-level document summarization (bulleted & executive)",
      "Key-point, definition, and concept extraction",
      "Question answering over document content",
      "Study note generation with structured topic headings",
    ],
    status: "Completed",
    github: "https://github.com/akashbaraskar/Gen-AI-PDF-summerizer",
    demo: null,
    image: null,
    color: "#f59e0b",
    featured: true,
  },
];

export const projectCategories = ["All", "Full Stack", "AI/ML", "Frontend", "Backend"];
