import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import ProjectVisual from '../components/ProjectVisual';

const STACK = [
  'React',
  'Vite',
  'Node.js',
  'Express',
  'Prisma ORM',
  'PostgreSQL',
  'FastAPI',
  'Python',
  'Qdrant',
  'Ollama',
  'all-MiniLM-L6-v2',
  'cross-encoder',
  'Docker Compose',
];

const METRICS = [
  { value: '4', label: 'Document Formats', detail: 'PDF, DOCX, XLSX, TXT (up to 50 MB)' },
  { value: '384', label: 'Vector Dimensions', detail: 'Dense embeddings via all-MiniLM-L6-v2' },
  { value: '6', label: 'Orchestrated Services', detail: 'Frontend, backend, DB, vector DB, text & visual AI' },
  { value: '39+18', label: 'Automated Tests Passed', detail: '39 text AI tests + 18 visual AI suite tests' },
  { value: '4', label: 'Predefined Roles', detail: 'Admin, Manager, Employee, Intern + protected Owner' },
  { value: '< 2s', label: 'Local Query Latency', detail: 'Hybrid search, reranking & grounded generation' },
];

const MICROSERVICES = [
  {
    service: 'Frontend',
    tech: 'React + Vite',
    role: 'Document workspace, file upload, semantic search UI, cited answer views, and admin dashboards.',
  },
  {
    service: 'Backend API',
    tech: 'Express + Prisma ORM',
    role: 'User authentication (JWT + rotating refresh tokens), tenant isolation, role management, and AI proxy.',
  },
  {
    service: 'Database',
    tech: 'PostgreSQL 15/16',
    role: 'Accounts, organizations, workspaces, departments, document metadata, and answer history.',
  },
  {
    service: 'Vector Database',
    tech: 'Qdrant',
    role: 'Text document vectors (384-dim) and visual embeddings (128-dim) with payload metadata.',
  },
  {
    service: 'Text AI Service',
    tech: 'FastAPI + Ollama',
    role: 'Page-aware chunking, hybrid retrieval (dense + BM25), cross-encoder reranking, and citation generation.',
  },
  {
    service: 'Visual AI Service',
    tech: 'FastAPI + ColPali + Qwen2-VL',
    role: 'Optional scanned-page ingestion using multi-vector page embeddings and visual QA.',
  },
];

const WORKFLOW = [
  {
    number: '01',
    title: 'Signature-Aware Ingestion',
    description:
      'Files (PDF, DOCX, XLSX, TXT) are inspected by binary signature rather than file extension alone. Content is partitioned into word-based chunks that never cross page boundaries.',
  },
  {
    number: '02',
    title: 'Vector Embedding & Payload Storage',
    description:
      'Each chunk is embedded into 384-dimensional space via all-MiniLM-L6-v2 and stored in Qdrant with tenant payload metadata (org_id, workspace_id, department_id, allowed_roles).',
  },
  {
    number: '03',
    title: 'Pre-Ranking Authorization Filter',
    description:
      'Before ranking or scoring occurs, Qdrant payload filters strictly limit search candidates to content the verified user is authorized to see. Unauthorized content is mathematically inaccessible.',
  },
  {
    number: '04',
    title: 'Hybrid Dense + Sparse Search',
    description:
      'Candidate passages undergo dual retrieval: semantic dense vector search combined with BM25 keyword matching, fused using Reciprocal Rank Fusion (RRF).',
  },
  {
    number: '05',
    title: 'Cross-Encoder Reranking',
    description:
      'Top candidates are reranked through a cross-encoder model (cross-encoder/ms-marco-MiniLM-L-6-v2) to prioritize context relevance over pure embedding cosine distance.',
  },
  {
    number: '06',
    title: 'Grounded Generation & Verbatim Citations',
    description:
      'Ollama llama3.2:3b generates answers strictly constrained to retrieved context. It extracts exact verbatim quotations with page numbers; if unsupported, it abstains from answering.',
  },
];

const CAPABILITIES = [
  {
    title: 'Zero Cloud Egress',
    description:
      'All embeddings, vector indices, and language model inference run locally on host infrastructure. Sensitive organizational data never touches third-party cloud APIs.',
  },
  {
    title: 'Verifiable Quotations',
    description:
      'Every answer is paired with page-level citations and verbatim excerpts. PDF page previews are rendered directly when original documents are preserved.',
  },
  {
    title: '4-Tier Access Control',
    description:
      'Organization → Workspace → Department → Role hierarchy with per-document permission grants. Even if the UI is bypassed, the retrieval engine blocks unauthorized passages.',
  },
  {
    title: 'Google Drive Integration',
    description:
      'OAuth connection allows importing files and folders while applying EKIP role-based permissions, decoupling external drive ACLs from internal document search.',
  },
];

export default function EkipCaseStudy() {
  return (
    <div className="case-study-page section-space">
      <Seo
        title="EKIP Case Study — Enterprise Knowledge Intelligence Platform"
        description="A local-first, privacy-respecting enterprise document workspace with hybrid RAG retrieval, verbatim citations, and multi-tier RBAC."
      />
      <article className="content-width">
        <Link to="/#projects" className="text-link case-study-back">
          <span aria-hidden="true">←</span> Back to work
        </Link>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <header className="case-study-hero">
          <span className="section-label">CASE STUDY / 01 · AI &amp; SYSTEMS</span>
          <div className="case-study-status">
            <span aria-hidden="true" />
            Development prototype · Local-first microservices architecture
          </div>
          <h1 className="display-heading">EKIP</h1>
          <p className="case-study-lede">
            Enterprise Knowledge Intelligence Platform — solving organizational document chaos
            with local-first hybrid RAG, verbatim quotation citations, and defense-in-depth authorization.
          </p>
          <div className="case-study-actions">
            <a
              href="https://github.com/Jnanamithran/ekip-platform"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              Explore repository <span aria-hidden="true">↗</span>
            </a>
            <Link to="/blog/ekip-enterprise-knowledge-intelligence" className="btn-ghost inline-flex items-center gap-2">
              Read technical article <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </header>

        {/* ── Key Highlights & Role ────────────────────────────────────── */}
        <div className="case-study-proof">
          <div>
            <span>MY ROLE</span>
            <p><strong>Full-Stack &amp; AI Systems Architect</strong> — Designed the microservices topology, hybrid RAG pipeline (dense + BM25 + cross-encoder rerank), and multi-tier RBAC authorization model.</p>
          </div>
          <div>
            <span>VERIFIED OUTCOME</span>
            <p><strong>39 Text AI &amp; 18 Visual AI Tests Passed</strong> — Sub-2s query latency on local hardware with zero external API dependencies, verbatim source citations, and pre-ranking tenant isolation.</p>
          </div>
        </div>

        {/* ── Interactive Workspace Mockup ────────────────────────────── */}
        <div className="case-study-visual-wrapper">
          <ProjectVisual project={{ id: 'ekip', title: 'EKIP', category: 'AI · SYSTEMS' }} />
          <p className="case-study-caption">
            EKIP interface preview: semantic search, cited answers with document badges, telemetry cards, and role-based access control.
          </p>
        </div>

        {/* ── Verified Metrics Grid ───────────────────────────────────── */}
        <section className="case-study-metrics-section">
          <span className="section-label">Key Specifications</span>
          <div className="case-study-metrics-grid">
            {METRICS.map(metric => (
              <div className="case-study-metric-card" key={metric.label}>
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label}</span>
                <p className="metric-detail">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Problem & Solution ──────────────────────────────────────── */}
        <section className="case-study-section case-study-overview">
          <div>
            <span className="section-label">01 / The problem</span>
            <h2 className="case-study-heading">Knowledge is useless when trapped in document silos.</h2>
          </div>
          <div className="case-study-copy">
            <p>
              Mid-sized organizations generate thousands of documents annually — policies, contracts,
              technical specifications, and financial reports. In most companies, this knowledge is
              scattered across shared drives, emails, and isolated folders.
            </p>
            <p>
              When employees search for answers, they waste hours opening dozen-page PDFs. Worse,
              commercial cloud AI solutions present compliance risks: uploading internal proprietary
              documents to public cloud LLMs risks confidential data exposure and creates recurring per-query costs.
            </p>
            <p>
              EKIP was built to prove a better architectural pattern: <strong>a local-first workspace that provides
              verifiable answers with exact source citations, strictly bounded by the user's role and department.</strong>
            </p>
          </div>
        </section>

        {/* ── Microservices Architecture ──────────────────────────────── */}
        <section className="case-study-section">
          <div className="case-study-section-heading">
            <span className="section-label">02 / System architecture</span>
            <h2 className="case-study-heading">6 decoupled services running locally.</h2>
          </div>
          <div className="case-study-table-wrap">
            <table className="case-study-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Technology</th>
                  <th>Core Responsibility</th>
                </tr>
              </thead>
              <tbody>
                {MICROSERVICES.map(row => (
                  <tr key={row.service}>
                    <td className="font-mono text-accent">{row.service}</td>
                    <td><strong>{row.tech}</strong></td>
                    <td>{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="case-study-caption">
            The full stack orchestrates via Docker Compose or natively on Windows using local PostgreSQL, Qdrant, and Ollama.
          </p>
        </section>

        {/* ── Ingestion to Answer Pipeline ────────────────────────────── */}
        <section className="case-study-section">
          <div className="case-study-section-heading">
            <span className="section-label">03 / The RAG pipeline</span>
            <h2 className="case-study-heading">From raw document to verified citation.</h2>
          </div>
          <ol className="case-study-workflow">
            {WORKFLOW.map(step => (
              <li className="case-study-workflow-step" key={step.number}>
                <span className="case-study-step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Product Principles & RBAC ───────────────────────────────── */}
        <section className="case-study-section">
          <div className="case-study-section-heading">
            <span className="section-label">04 / Security &amp; authorization</span>
            <h2 className="case-study-heading">Defense-in-depth across every layer.</h2>
          </div>
          <div className="case-study-capabilities">
            {CAPABILITIES.map((capability, index) => (
              <article className="case-study-capability" key={capability.title}>
                <span className="section-label">0{index + 1}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
          <div className="case-study-note">
            <span className="section-label">4-Tier Hierarchy</span>
            <p>
              <strong>Organization → Workspace → Department → Role.</strong> Candidate chunks in Qdrant carry tenant
              metadata payloads. Access filters are applied before similarity calculation or generation occurs, ensuring
              unauthorized content is mathematically invisible to the model.
            </p>
          </div>
        </section>

        {/* ── Tech Stack Tags ─────────────────────────────────────────── */}
        <section className="case-study-section case-study-stack">
          <div>
            <span className="section-label">05 / Technology stack</span>
            <h2 className="case-study-heading">Engineered for privacy and performance.</h2>
          </div>
          <div className="project-card-tags">
            {STACK.map(technology => <span className="tag" key={technology}>{technology}</span>)}
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────────────── */}
        <footer className="case-study-footer">
          <p>
            EKIP demonstrates full-stack enterprise RAG patterns on local hardware.
            Designed and built by Jnanamithran M.
          </p>
          <Link to="/#projects" className="text-link">
            Explore more selected work <span aria-hidden="true">↗</span>
          </Link>
        </footer>
      </article>
    </div>
  );
}
