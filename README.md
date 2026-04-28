# VideshFlow

VideshFlow is an AI-powered compliance orchestrator designed to automate and streamline the complexities of Indian Foreign Exchange Management Act (FEMA) and Customs law analysis. By leveraging multi-agent workflows and high-dimensional semantic search, VideshFlow assists businesses and legal professionals in ensuring cross-border trade remains compliant with the latest government circulars and gazettes.

---

## 🏗️ System Architecture

VideshFlow follows a modern decoupled architecture designed for high availability and complex reasoning capabilities.

1.  **Frontend (UI/UX):** Built with Next.js 15, utilizing Server Components for performance and Client Components for real-time agentic chat and interactive dashboards.
2.  **Orchestration Layer:** A FastAPI backend acting as the "central brain," managing stateful agentic workflows, request routing, and security.
3.  **Agentic Engine:** Powered by LangGraph/CrewAI, implementing multi-step reasoning, self-correction, and legal tool-calling.
4.  **Vector Knowledge Base:** Pinecone handles the storage and retrieval of embedded Indian Law documents (Customs/FEMA) for RAG (Retrieval-Augmented Generation).
5.  **Relational Storage:** Supabase (PostgreSQL) serves as the system of record for user profiles, case history, and document metadata.
6.  **Document Processing:** A dedicated pipeline using Unstructured.io to parse complex legal PDFs and shipping bills.

---

## 🛠️ Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), Tailwind CSS, Lucide React |
| **Backend API** | FastAPI (Python 3.11+), Pydantic v2 |
| **Agent Framework** | LangGraph / CrewAI |
| **Database** | PostgreSQL (Supabase) |
| **Vector DB** | Pinecone |
| **Auth** | Supabase Auth |
| **Parsing** | Unstructured.io, PyMuPDF |
| **LLMs** | OpenAI GPT-4o / Claude 3.5 Sonnet |

---

## 📊 Data Schema

### Relational Database (PostgreSQL)

**Table: `users`**
- `id`: UUID (Primary Key)
- `email`: String (Unique)
- `company_name`: String
- `iec_code`: String (Import Export Code)
- `created_at`: Timestamp

**Table: `compliance_cases`**
- `id`: UUID (Primary Key)
- `user_id`: UUID (FK -> users)
- `status`: Enum (Draft, Analyzing, Verified)
- `case_type`: Enum (FEMA, Customs)
- `summary`: Text
- `risk_score`: Float

**Table: `documents`**
- `id`: UUID (Primary Key)
- `case_id`: UUID (FK -> compliance_cases)
- `storage_path`: String (S3/Supabase Storage)
- `doc_type`: String (Bill of Entry, Invoice, etc.)
- `extracted_data`: JSONB

**Table: `agent_logs`**
- `id`: UUID (Primary Key)
- `session_id`: UUID
- `user_prompt`: Text
- `agent_thought_process`: Text
- `final_response`: Text

### Vector Knowledge Base (Pinecone)

**Namespace: `indian_laws`**
- `id`: Vector ID
- `values`: [Embedding Dimensions]
- `metadata`:
    - `text_chunk`: String (Actual legal text)
    - `source_law`: String (Act name or Circular No.)
    - `section_ref`: String
    - `effective_date`: Date

---

## 🚀 API Endpoints

### Agentic Workflows
- `POST /api/v1/agent/query`: Initiates a multi-step reasoning cycle for a legal query.
- `GET /api/v1/agent/stream`: Server-Sent Events (SSE) endpoint for real-time agent "thought" updates.

### Compliance Management
- `POST /api/v1/compliance/analyze-doc`: Uploads a shipping or legal document for automated FEMA/Customs checking.
- `GET /api/v1/cases/history`: Retrieves the list of previous audits and agent interactions.

### Knowledge Management (Admin)
- `POST /api/v1/knowledge/ingest`: Admin-only endpoint to process and embed new Government circulars.

---

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ & npm/pnpm
- Python 3.11+
- Supabase Account
- Pinecone API Key
- OpenAI/Anthropic API Key

### Backend Setup
1. Navigate to `/backend`.
2. Create a virtual environment: `python -m venv venv`.
3. Install dependencies: `pip install -r requirements.txt`.
4. Configure `.env`:
   ```env
   SUPABASE_URL=your_url
   SUPABASE_SERVICE_KEY=your_key
   PINECONE_API_KEY=your_key
   OPENAI_API_KEY=your_key
   ```
5. Start the server: `uvicorn main:app --reload`.

### Frontend Setup
1. Navigate to `/frontend`.
2. Install dependencies: `npm install`.
3. Configure `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   API_GATEWAY_URL=http://localhost:8000
   ```
4. Start the development server: `npm run dev`.

---

## 🛡️ Security & Compliance
- **Auth:** All endpoints are protected via Supabase JWT verification.
- **Data Privacy:** Extracted document data is encrypted at rest in PostgreSQL.
- **Audit Trails:** Every agentic decision is logged in `agent_logs` for regulatory transparency.

---

## 📄 License
This project is proprietary. For licensing inquiries, contact the VideshFlow legal team.