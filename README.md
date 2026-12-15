# Engineering Memory AI

**Your engineering team's searchable memory, powered by AI.**

Engineering Memory AI is a local-first AI-powered knowledge retrieval system designed to capture, organize, and search engineering conversations.

Instead of repeatedly searching through Discord messages, technical discussions, and previous decisions, developers can ask questions in natural language and retrieve relevant answers with their original conversation context.

The goal is simple: make your engineering team's collective knowledge searchable and reusable.

## Key Features

- **Semantic Search:** Search engineering discussions using natural-language questions rather than exact keywords.
- **RAG Pipeline:** Retrieve relevant conversation chunks and use them as context for AI-generated responses.
- **Discord Integration:** Ingest engineering conversations and make messages searchable.
- **Thread Context Retrieval:** Preserve relationships between messages to provide more meaningful search results.
- **Local LLM Inference:** Run AI models locally through Ollama without depending on paid AI APIs.
- **Vector Search:** Store and retrieve embeddings using Qdrant.
- **Persistent Storage:** Use PostgreSQL to manage structured application data and conversation records.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Web application |
| React | User interface |
| TypeScript | Type safety |
| PostgreSQL | Relational database |
| Prisma | Database ORM |
| Qdrant | Vector database |
| Ollama | Local LLM inference |
| Qwen3 8B | Language model |
| Discord API | Conversation ingestion |
| Docker | Infrastructure and services |
| pnpm | Monorepo package management |

## Architecture

The application follows a retrieval-augmented generation (RAG) architecture.

```mermaid
flowchart TD
    A[Discord Conversations] --> B[Discord Worker]
    B --> C[Message Processing]
    C --> D[Embedding Generation]
    D --> E[Qdrant Vector Database]
    C --> F[PostgreSQL]
    G[User Question] --> H[Next.js Application]
    H --> I[Semantic Retrieval]
    I --> E
    E --> J[Relevant Context]
    F --> J
    J --> K[Ollama - Qwen3 8B]
    K --> L[AI Generated Answer]
```

## How It Works

1. **Ingestion:** Engineering conversations are collected from Discord.
2. **Processing:** Messages are processed and organized while preserving relevant conversation relationships.
3. **Embedding:** Text is converted into vector embeddings.
4. **Storage:** Embeddings are stored in Qdrant, while structured records are maintained in PostgreSQL.
5. **Retrieval:** When a user asks a question, semantic search finds relevant engineering discussions.
6. **Generation:** Retrieved context is passed to the local LLM through Ollama to generate a contextual response.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- pnpm (11.15.1)
- Docker and Docker Compose
- Ollama

### 1. Clone the repository

```bash
git clone https://github.com/Sheraz-Ilyas/engineering-memory.git

cd engineering-memory
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start infrastructure

Start PostgreSQL and Qdrant using Docker Compose:

```bash
docker compose up -d
```

Default local service ports:

- PostgreSQL: `5432`
- Qdrant HTTP: `6333`
- Qdrant gRPC: `6334`

### 4. Set up Ollama

Install Ollama and pull the Qwen3 model:

```bash
ollama pull qwen3:8b
```

Make sure Ollama is running before starting the application.

### 5. Configure environment variables

Configure the environment variables required by the web application and Discord worker.

These should include the relevant database connection, Qdrant configuration, Ollama endpoint, and Discord integration credentials.

Keep secrets in local environment files and never commit them to GitHub.

### 6. Run the application

Start the web application:

```bash
pnpm dev:web
```

Start the Discord worker separately:

```bash
pnpm dev:worker
```

## Project Structure

```text
engineering-memory/
│
├── apps/
│   ├── web/                  # Next.js application
│   └── discord-worker/       # Discord ingestion worker
│
├── packages/                 # Shared packages
│
├── docker-compose.yml        # PostgreSQL and Qdrant
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── README.md
```

## Design Philosophy

Engineering Memory AI is built around three principles:

- **Privacy First:** Prefer local infrastructure and local model inference.
- **Context Matters:** Search should retrieve meaningful discussions, not just matching words.
- **Reusable Knowledge:** Engineering decisions and solutions should remain accessible instead of getting lost in chat history.

## Future Improvements

- GitHub integration for retrieving code discussions, pull requests, and technical decisions.
- MCP integration to expose engineering knowledge to AI coding assistants.
- Improved conversation ranking and contextual retrieval.
- More integrations with engineering communication platforms.

## Author

**Sheraz Ilyas**

Full Stack Engineer | AI Engineering | RAG Systems

- GitHub: https://github.com/Sheraz-Ilyas
- Portfolio: https://sheraz-ilyas.vercel.app/

---

*Engineering Memory AI — Stop searching old conversations. Start using your team's collective knowledge.*
