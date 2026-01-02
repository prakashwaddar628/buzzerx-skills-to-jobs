# BuzzerX 🚀

**An AI-first skills-to-jobs coaching platform built on Microsoft Azure.**

> **Status:** Built for Microsoft Imagine Cup 2026

BuzzerX is designed to help students from tier-2 and tier-3 cities bridge the gap between education and employment. It moves students from scattered learning to personalized roadmaps and real internship opportunities by intelligently analyzing resumes and matching them with job requirements.

> *"We treat both students and jobs as skill vectors."*

---

## 👥 Contributors

* **Prakash L Waddar** - *Lead Developer / Architect*
* **Shravya N Bhat** - *Lead Developer / Architect*

---

## 🏗 High-Level Architecture

BuzzerX leverages a hybrid AI approach to analyze student profiles and match them against job descriptions.

1.  **Student Resume** ➔ **Skill Extraction (Hybrid AI)**
2.  Data Stored in **Azure SQL**
3.  Jobs Indexed in **Azure AI Search**
4.  **Semantic + Vector Matching** performed
5.  Output: **Ranked Job Matches & Personalized Roadmaps**

---

## ☁️ Tech Stack & Azure Services

### Core Frameworks
* **Frontend/API:** Next.js
* **Language:** TypeScript / JavaScript

### Microsoft Azure Services
| Service | Purpose |
| :--- | :--- |
| **Azure SQL** | Stores user profiles, authentication data, and skill vectors. |
| **Azure Blob Storage** | Secure storage for uploaded resume PDFs. |
| **Azure AI Vision / Document Intelligence** | Extracts text and layout data from resumes. |
| **Azure AI Language** | Performs skill extraction and entity recognition. |
| **Azure AI Search** | Handles semantic matching between candidates and job descriptions. |

---

## 🔄 System Workflows

### 1. Sign Up Architecture
The onboarding process secures user data and files immediately.

1.  **User Interface:** User submits Signup Form (Text Data + Resume PDF).
2.  **API Route:** `/api/auth/signup` (Next.js).
3.  **Process:**
    * Upload Resume ➔ **Azure Blob Storage**.
    * Save User Data ➔ **Azure SQL**.
    * Store `resumeBlobUrl` reference in the database.
4.  **Result:** User created successfully.

### 2. Login Flow
Standard secure authentication flow.

1.  **User Interface:** Login Page.
2.  **API Route:** `POST /api/auth/login`.
3.  **Verification:** Verify email & hash password (using `bcrypt`).
4.  **Session:** Generate JWT / Create Session.
5.  **Redirect:** User sent to `/analyze` dashboard.

### 3. Resume Analysis & Parsing
This is the core engine of BuzzerX.

1.  **Fetch:** Backend retrieves PDF from **Azure Blob Storage**.
2.  **Extract:** Convert PDF to text (using `pdf-parse` or Azure Document Intelligence).
3.  **Identify:** Skill extraction (currently rule-based, moving to Azure AI Language).
4.  **Analyze:** Compare extracted skills against market data to find strengths, gaps, and calculate a "readiness score."

---

## 💾 Data Model Example

**Job Document Structure (JSON)**
The system parses job postings into this format for vector matching:

```json
{
  "id": "job-001",
  "title": "Junior Backend Developer Intern",
  "company": "Local Startup",
  "location": "Karwar",
  "type": "Internship",
  "skills": ["python", "fastapi", "sql", "git", "docker"],
  "description": "Work on APIs and backend systems using Python."
}
```
---
## 🛠 Installation & Setup
To run this project locally, ensure you have the required dependencies installed.

1. Clone the repository
Bash
git clone https://github.com/your-username/buzzerx.git](https://github.com/your-username/buzzerx.git)
cd buzzerx
2. Install Dependencies
Install the core Azure SDKs, authentication packages, and utility libraries.

Bash

# Azure Services
npm install @azure/storage-blob @azure/ai-text-analytics tedious

# Database & Auth
npm install bcrypt tedious jsonwebtoken cookie bcryptjs

# Utilities
npm install pdf-parse

# Development Types
npm install -D @types/jsonwebtoken @types/cookie @types/bcryptjs
3. Environment Variables
Create a .env.local file and configure your Azure credentials:

Code snippet

AZURE_SQL_CONNECTION_STRING=...
AZURE_STORAGE_CONNECTION_STRING=...
AZURE_AI_ENDPOINT=...
AZURE_AI_KEY=...
JWT_SECRET=...
4. Run the Development Server
Bash

npm run dev
Future Roadmap
[ ] Full migration from rule-based parsing to Azure AI Language for advanced entity recognition.

[ ] Implementation of Azure AI Search for real-time semantic matching.

[ ] Integration of Generative AI for personalized resume feedback.


Would you like me to help you draft the `Next.js` API route for the signup flow (`/api/auth/signup`) next?

---