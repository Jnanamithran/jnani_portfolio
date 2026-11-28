# Building EKIP: An Enterprise Knowledge Intelligence Platform from Scratch

*November 19, 2026 · 10 min read*

---

## 📝 Behind the Build

### Why EKIP?

I've always been fascinated by the gap between how organizations store knowledge and how easily people can actually use it. In most companies, critical information is scattered across PDFs, spreadsheets, Word documents, and text files — buried in shared drives, email attachments, and forgotten folders. When someone needs an answer, they don't want to search through ten documents; they want a direct answer with a source they can verify.

That's the problem EKIP (Enterprise Knowledge Intelligence Platform) sets out to solve: **a local-first, privacy-respecting document workspace where employees can upload organizational documents and get cited, verifiable answers — only from content they're authorized to see.**

---

### The Journey

Building EKIP was as much an exercise in constraints as it was in features. Here's how it came together:

#### Phase 1: Defining the Boundaries

The first decision was architectural: **local-first.** I chose to keep models and data on the user's own infrastructure rather than relying on cloud APIs. This meant:
- **No data leaves the organization's network**
- **Zero per-query API costs**
- **Full control over who can access what**

The trade-off? Running a local LLM (Ollama `llama3.2:3b`), an embedding model (`all-MiniLM-L6-v2`), a vector database (Qdrant), and multiple services meant orchestrating six+ moving parts just to get a "hello world" working:

```text
Browser
  └── React + Vite frontend :5173
         └── Express + Prisma backend :5000
              ├── PostgreSQL :5432 (users, orgs, workspaces, metadata)
              └── FastAPI AI service :8000
                   ├── Qdrant :6333 (vector search)
                   ├── Ollama :11434 (local llama3.2:3b runtime)
                   └── Optional Visual AI service :8001 (ColPali + Qwen2-VL)
```

#### Phase 2: The RAG Pipeline

The core of EKIP is a Retrieval-Augmented Generation (RAG) pipeline designed around one non-negotiable rule: **citations aren't a nice-to-have; they're the product.** An answer without a verifiable source is just a guess.

1. **Ingest**: File-type signature detection (not just extension) parses PDF, DOCX, XLSX, and TXT files into word-based chunks that never cross page boundaries.
2. **Embed & Index**: `all-MiniLM-L6-v2` produces 384-dimensional dense vectors stored in Qdrant with access control payloads (`org_id`, `workspace_id`, `department_id`, `allowed_roles`).
3. **Retrieve**: Filter candidate vectors by tenant and role *before* ranking. Fuse dense vector search with BM25 sparse search using Reciprocal Rank Fusion (RRF), then rerank with a cross-encoder (`cross-encoder/ms-marco-MiniLM-L-6-v2`).
4. **Generate**: Ollama `llama3.2:3b` generates responses constrained strictly to retrieved context.
5. **Cite**: The model is prompted to select exact verbatim quotations from the context. If the model cannot ground an answer with verified quotes, it produces a clear abstention rather than hallucinating.

#### Phase 3: Authorization at Every Layer

Authorization isn't just a frontend concern in EKIP — it is enforced with defense-in-depth:
- **API route level**: JWT verification with rotating refresh tokens and role-gated middleware.
- **Tenant scoping**: Organization, workspace, and department derivations are bound to the verified token, never trusted from client request parameters.
- **Retrieval layer**: Qdrant payload filters are applied **before** vectors reach similarity scoring or reranking. Unauthorized content is mathematically invisible to the model.

---

## 📊 System Architecture & Microservices

EKIP decouples business logic, metadata management, and AI computation into a containerized microservice topology:

| Service | Technology | Responsibility |
|---|---|---|
| **Frontend** | React + Vite | UI workspace, document upload, semantic search, cited view |
| **Backend** | Express + Prisma ORM | Auth, role-based access middleware, workspace management, AI proxy |
| **Database** | PostgreSQL 15/16 | Accounts, organizations, workspaces, document records, query history |
| **Vector DB** | Qdrant | Dense text vectors (384-dim) and visual embeddings (128-dim) |
| **Text AI Service** | FastAPI + Ollama | Ingestion, chunking, hybrid retrieval, cross-encoder rerank, Q&A |
| **Visual AI Service** | FastAPI + ColPali + Qwen2-VL | Optional scanned PDF page embeddings and visual QA |

---

## 🔐 The 4-Tier Authorization Hierarchy

EKIP enforces a strict top-down access structure:

```
Organization → Workspace → Department → Role
```

- **Organization**: Top-level tenant boundary.
- **Workspace**: Dedicated team environment with scoped document storage.
- **Department**: Sub-team boundary with safety constraints (deletion is blocked if documents or members remain assigned).
- **Role Hierarchy**: Four predefined roles (`Admin`, `Manager`, `Employee`, `Intern`) plus a permanent, non-transferable `Owner` role. Custom permissions can be configured per department.
- **Document-Level Access Grants**: Each uploaded file explicitly declares which roles are permitted to view and search its content.

---

## 🧪 Verified Development Results

During local development validation and automated test suites:
- **Text AI Service Tests**: 39 passed (ingestion, chunking boundaries, hybrid search, citation extraction, RBAC payload filtering).
- **Visual AI Service Tests**: 18 passed (ColPali page embedding validation, visual QA routing).
- **Supported Formats**: PDF, DOCX, XLSX, TXT (up to 50 MB per file).
- **Telemetry**: Full health checks across backend, FastAPI services, and Qdrant instances with sub-2s answer generation on local hardware.

---

## 💡 Lessons Learned

### What Worked Well
1. **Defense-in-depth authorization**: Filtering at the vector database payload level before reranking guaranteed that unauthorized tokens never entered the LLM's context window.
2. **Local-first privacy**: Keeping data within the organization's network eliminated external compliance hurdles and cloud inference billing.
3. **Quotation-based generation**: Forcing the model to output exact citations and abstaining when uncertain dramatically curtailed hallucination.

### What I'd Do Differently
1. **Early retrieval benchmarks**: Establish standardized MRR (Mean Reciprocal Rank) and NDCG benchmarks from day one rather than evaluating informally.
2. **GPU orchestration**: Running ColPali and Qwen2-VL locally requires dedicated NVIDIA CUDA memory; isolating it behind a separate optional Docker profile was essential to keep the core text pipeline accessible.
3. **Structured observability**: Implement OpenTelemetry tracing across the 6 microservices early to monitor latency across parsing, vector search, and model generation.

---

## 🗺️ Roadmap & Next Steps

- [ ] Production deployment guide with automated TLS, Vault secrets, and scheduled backups
- [ ] Retrieval quality benchmark with automated precision/recall evaluation
- [ ] Format expansion for PPTX presentations and CSV datasets
- [ ] Advanced Google Drive permission sync preserving existing drive ACLs
