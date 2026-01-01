## BuzzerX

BuzzerX is an AI-first skills-to-jobs coaching platform built on Microsoft Azure.
It helps students from tier-2 and tier-3 cities move from scattered learning
to personalized roadmaps and real internship opportunities.

Built for Microsoft Imagine Cup 2026.

## SignUp Architecture
        User Signup Page
           ↓
        FormData (text + resume.pdf)
           ↓
        /api/auth/signup (Next.js API)
           ↓
        1. Upload resume → Azure Blob Storage
        2. Save user → Azure SQL
        3. Store resumeBlobUrl in DB
           ↓
        Return success
## Required
```
   npm install @azure/storage-blob bcrypt tedious
   npm install pdf-parse
   npm install @azure/ai-text-analytics
   npm install jsonwebtoken cookie bcryptjs
   npm install -D @types/jsonwebtoken @types/cookie @types/bcryptjs
```


## Analyze resume
      Resume PDF → Azure AI Vision / Document Intelligence
                 → Extract text
                 → Azure AI Language (skills)

## Used Azure services
        Azure SQL           user + profile data
        Azure Blob Storage  resume PDFs
        Azure AI Language   skill extraction
        Azure AI Search     matching

## storage
        Azure SQL           → user data
        Azure Blob Storage  → resume PDFs
        Azure AI (later)    → analysis

## Login Flow
      Login Page
         ↓
      POST /api/auth/login
         ↓
      Verify email + password (bcrypt.compare)
         ↓
      Create session / JWT
         ↓
      Redirect to /analyze

## Analyze Flow
      UI (unchanged)
       ↓
      Analyze API (real logic)
       ↓
      Data source (resume / profile / later AI)

## Resume Parser
      Resume PDF (Azure Blob)
         ↓
      Backend fetches PDF
         ↓
      Text extraction (PDF → text)
         ↓
      Skill extraction (rule-based now)
         ↓
      Analyze API (strengths / gaps / score)

**We treat both students and jobs as skill vectors.**
## High Level Architecture
      Student Resume
         ↓
      Skill Extraction (Hybrid AI)
         ↓
      Stored in Azure SQL
         ↓
      Azure AI Search Index (Jobs)
         ↓
      Semantic + Vector Matching
         ↓
      Ranked Job Matches

## Example job document (JSON)
   {
     "id": "job-001",
     "title": "Junior Backend Developer Intern",
     "company": "Local Startup",
     "location": "Karwar",
     "type": "Internship",
     "skills": ["python", "fastapi", "sql", "git", "docker"],
     "description": "Work on APIs and backend systems using Python."
   }