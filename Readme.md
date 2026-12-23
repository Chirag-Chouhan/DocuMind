# DocuMind — AI Research & Learning Workspace

A full-stack, RAG-powered AI research and learning workspace that lets users upload multi-format sources, chat with them using inline clickable citations, and turn documents into interactive study tools like flashcards, quizzes, and mindmaps.

## Architecture (High-Level Design)

![DocuMind High-Level Design](./docs/hld.png)

## Key Features

- **Google OAuth & Session Auth:** Secure sign-in and workspace-level isolation per user powered by Better Auth.
- **Multi-Format Source Ingestion:** Upload PDFs, web pages (Firecrawl), and sources into dedicated workspaces with Cloudinary storage and asynchronous indexing.
- **Streaming RAG Chat with Citations:** Real-time SSE streaming responses grounded in uploaded sources (top 6 chunks, score ≥ 0.3) with inline clickable citations and hover previews.
- **Persistent Memory & Web Search:** Long-term conversation memory powered by Mem0 and optional live web search augmented by Tavily.
- **Interactive Learning Hub:** Automatically generate flashcards, animated quizzes, summaries, reports, and interactive React Flow mindmaps from workspace sources—click nodes to explore topics directly in chat.
- **Background Processing:** Reliable asynchronous extraction, chunking, embedding, and artifact generation orchestrated with Inngest.

## Tech Stack

- **Frontend:** Next.js 16, React, TypeScript, Tailwind CSS, TanStack Query, Zustand, React Flow
- **Backend:** Express 5 API (layered architecture: routes, controllers, services, repositories), SSE Chat Streaming
- **Database & ORM:** PostgreSQL, Prisma
- **AI, RAG & Search:** OpenAI (Chat + Embeddings), Pinecone (Vector Database), Tavily, Mem0
- **Ingestion & Storage:** Cloudinary, Firecrawl, Transcript Processing
- **Background Jobs:** Inngest
- **Authentication:** Better Auth (Google OAuth)