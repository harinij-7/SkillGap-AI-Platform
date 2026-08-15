# SkillGap AI - Platform Architecture & System Specification

SkillGap AI is an AI-powered recruitment SaaS platform built from scratch with a unified Node.js + Express backend, Prisma ORM database, Python FastAPI AI microservice, React + Vite web frontend, and Flutter mobile application.

## System Topology

```
                                  +-----------------------+
                                  | React + Vite Website  |
                                  +-----------+-----------+
                                              |
                                              v
+------------------------+        +-----------+-----------+        +------------------------+
|  Flutter Mobile App    |------> | Node.js Backend API   |------> |  PostgreSQL / Prisma   |
|     (Android/Dart)     |        |   (Express + TS)      |        |        Database        |
+------------------------+        +-----------+-----------+        +------------------------+
                                              |
                                              v
                                  +-----------+-----------+
                                  | Python FastAPI AI     |
                                  |   Microservice        |
                                  +-----------------------+
```

---

## 1. Transparent Smart Matching Algorithm

The platform eliminates black-box job rejections by enforcing a transparent 6-pillar weighted match score formula:

$$\text{Match Score} = 0.40(S_{\text{tech}}) + 0.20(E_{\text{exp}}) + 0.15(E_{\text{edu}}) + 0.10(R_{\text{quality}}) + 0.10(P_{\text{projects}}) + 0.05(C_{\text{certs}})$$

| Pillar | Weight | Description |
| :--- | :--- | :--- |
| **Technical Skills ($S_{\text{tech}}$)** | **40%** | Ratio of candidate skills matching required job skills |
| **Experience ($E_{\text{exp}}$)** | **20%** | Candidate years of experience vs job experience requirement |
| **Education ($E_{\text{edu}}$)** | **15%** | Highest degree qualification match |
| **Resume Quality ($R_{\text{quality}}$)** | **10%** | ATS keyword density and formatting score (0-100) |
| **Projects ($P_{\text{projects}}$)** | **10%** | Practical project portfolio density |
| **Certifications ($C_{\text{certs}}$)** | **5%** | Verified cloud/framework certifications |

---

## 2. Closed-Loop Candidate Journey

```
Resume Upload ──> ATS Scoring ──> Skill Extraction ──> Skill Gap Detection
                                                               │
Hired! <── Interview Invitation <── Applicant Kanban <── Job Match & Application
   │                                     │
   └── 30-Day Growth Roadmap <── Recruiter Rejection Feedback
```

---

## 3. Technology Stack Summary

- **Frontend Website**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Axios, React Router v6.
- **Mobile Application**: Flutter 3.x, Dart (Android Target).
- **Backend Service**: Node.js, Express.js, TypeScript, JWT Auth, Multer File Upload, Axios AI Client.
- **Database Layer**: PostgreSQL / SQLite, Prisma ORM 5.x.
- **AI Microservice**: Python 3.10+, FastAPI, Uvicorn, Rule-based NLP & ML matching engines.
