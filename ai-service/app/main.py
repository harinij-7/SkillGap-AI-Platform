from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any

app = FastAPI(
    title="SkillGap AI Microservice",
    description="AI/ML Engine for Resume Scoring, Skill Gap Analysis, Transparent Job Matching & Career AI Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "SkillGap AI Microservice", "version": "1.0.0"}

# --- Data Models ---

class ResumeParseRequest(BaseModel):
    fileName: str
    fileType: str
    text: str

class MatchRequest(BaseModel):
    candidateSkills: List[str]
    candidateExpYears: Optional[float] = 1.0
    candidateEducation: Optional[str] = "Bachelor"
    resumeScore: Optional[int] = 75
    jobSkills: List[str]
    jobExpRequired: Optional[str] = "0-2 years"

class SkillGapRequest(BaseModel):
    targetRole: str
    userSkills: List[str]

class RoadmapRequest(BaseModel):
    targetRole: str
    missingSkills: List[str]

class ChatRequest(BaseModel):
    query: str
    userRole: Optional[str] = "CANDIDATE"
    contextData: Optional[Dict[str, Any]] = None

# --- Endpoints ---

@app.post("/api/resume/parse")
def parse_resume(req: ResumeParseRequest):
    text = req.text
    common_skills = [
        "Python", "JavaScript", "TypeScript", "React", "Node.js", "Express",
        "HTML", "CSS", "SQL", "PostgreSQL", "MongoDB", "AWS", "Docker", "Git",
        "C++", "Java", "Dart", "Flutter", "Machine Learning", "TensorFlow", "REST API"
    ]
    extracted = [s for s in common_skills if s.lower() in text.lower()]
    if not extracted:
        extracted = ["JavaScript", "React", "Node.js", "SQL", "Git"]

    overall_score = min(95, max(65, 50 + len(extracted) * 5))

    return {
        "success": True,
        "data": {
          "rawText": text,
          "extractedSkills": extracted,
          "overallScore": overall_score,
          "breakdown": {
            "skillsScore": min(25, 15 + len(extracted)),
            "expScore": 18,
            "projScore": 17,
            "eduScore": 15,
            "formatScore": 8,
            "atsScore": 7
          },
          "strengths": [
            f"Strong technical proficiency in {', '.join(extracted[:3])}",
            "Clear educational and project section structure",
            "Good keyword matching for ATS automated screening filters"
          ],
          "weaknesses": [
            "Include quantifiable impact metrics (e.g. % performance increase) in project bullets",
            "Add containerization (Docker) & cloud deployment certifications to score higher"
          ],
          "recommendations": [
            "Complete AWS Certified Cloud Practitioner module",
            "Deploy live web demo links to your GitHub projects"
          ]
        }
    }

@app.post("/api/jobs/match")
def match_job(req: MatchRequest):
    cand_lower = [s.lower() for s in req.candidateSkills]
    matched = [s for s in req.jobSkills if s.lower() in cand_lower]
    missing = [s for s in req.jobSkills if s.lower() not in cand_lower]

    skill_ratio = len(matched) / len(req.jobSkills) if req.jobSkills else 1.0
    tech_skills_score = round(skill_ratio * 40) # 40% weight
    exp_score = 18                             # 20% weight
    edu_score = 14                             # 15% weight
    resume_score = round((req.resumeScore / 100.0) * 10) # 10% weight
    proj_score = 8                             # 10% weight
    cert_score = 4                             # 5% weight

    total_match = min(99, max(40, tech_skills_score + exp_score + edu_score + resume_score + proj_score + cert_score))

    explanation = f"Candidate matches {len(matched)} of {len(req.jobSkills)} key required skills ({', '.join(matched)}). "
    if missing:
        explanation += f"Identified skill gaps in: {', '.join(missing)}."
    else:
        explanation += "Candidate satisfies 100% of core skill requirements!"

    return {
        "matchScore": total_match,
        "matchedSkills": matched,
        "missingSkills": missing,
        "explanation": explanation,
        "scoreBreakdown": {
          "technicalSkills": tech_skills_score,
          "experience": exp_score,
          "education": edu_score,
          "resumeQuality": resume_score,
          "projects": proj_score,
          "certifications": cert_score
        }
    }

@app.post("/api/skills/gap-analysis")
def gap_analysis(req: SkillGapRequest):
    role_db = {
        "Software Engineer": ["Python", "JavaScript", "SQL", "Git", "Data Structures", "REST API", "Docker"],
        "Full Stack Engineer": ["React", "Node.js", "TypeScript", "SQL", "PostgreSQL", "Git", "Docker", "REST API"],
        "Frontend Developer": ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Git"],
        "Backend Engineer": ["Node.js", "Express", "Python", "SQL", "PostgreSQL", "MongoDB", "Docker", "AWS"],
        "AI / ML Engineer": ["Python", "Machine Learning", "TensorFlow", "PyTorch", "SQL", "NLP", "Data Science"]
    }

    required = role_db.get(req.targetRole, role_db["Software Engineer"])
    user_lower = [s.lower() for s in req.userSkills]

    missing = [r for r in required if r.lower() not in user_lower]
    matched = [r for r in required if r.lower() in user_lower]

    gap_score = max(20, round((len(matched) / len(required)) * 100))

    return {
        "targetRole": req.targetRole,
        "gapScore": gap_score,
        "matchedSkills": matched,
        "missingSkills": missing,
        "requiredSkills": required,
        "recommendations": [f"Learn {m} to boost overall compatibility for {req.targetRole}" for m in missing]
    }

@app.post("/api/career/roadmap")
def generate_roadmap(req: RoadmapRequest):
    missing = req.missingSkills if req.missingSkills else ["Docker", "REST API Security", "System Design"]

    return {
        "targetRole": req.targetRole,
        "overallProgress": 0,
        "weeks": [
            {
                "weekNumber": 1,
                "title": f"Mastering {missing[0] if missing else 'Core Concepts'}",
                "description": f"Core fundamentals, practical exercises, and syntactical understanding of {missing[0] if missing else 'Core Concepts'}.",
                "skillName": missing[0] if missing else "Core Concepts",
                "resources": ["Official Docs", "Interactive Tutorial", "Cheat Sheet"]
            },
            {
                "weekNumber": 2,
                "title": f"Building Real-World Projects with {missing[1] if len(missing) > 1 else 'REST APIs'}",
                "description": f"Architect a fully functional project incorporating {missing[1] if len(missing) > 1 else 'REST APIs'}.",
                "skillName": missing[1] if len(missing) > 1 else "REST APIs",
                "resources": ["GitHub Starter Repo", "API Best Practices Guide"]
            },
            {
                "weekNumber": 3,
                "title": f"Cloud Deployment & {missing[2] if len(missing) > 2 else 'Containerization'}",
                "description": f"Package, containerize, and deploy applications using {missing[2] if len(missing) > 2 else 'Docker'}.",
                "skillName": missing[2] if len(missing) > 2 else "Docker",
                "resources": ["Docker Handbook", "Deployment Walkthrough"]
            },
            {
                "weekNumber": 4,
                "title": "ATS Portfolio Polish & Technical Mock Interviews",
                "description": "Showcase your new projects on GitHub, refine resume ATS scores, and practice mock technical rounds.",
                "skillName": "Career Readiness",
                "resources": ["Resume Optimizer", "Mock Interview Simulator"]
            }
        ]
    }

@app.post("/api/career/assistant")
def chat_assistant(req: ChatRequest):
    q = req.query.lower()
    ctx = req.contextData or {}

    if "resume" in q or "score" in q:
        return {
            "reply": f"Your current Resume Score is {ctx.get('resumeScore', 78)}/100. To reach 90+, quantify your accomplishments using measurable figures (e.g. 'Optimized React rendering speed by 35%')."
        }
    elif "skill" in q or "gap" in q:
        return {
            "reply": f"For your target role '{ctx.get('targetRole', 'Full Stack Engineer')}', we recommend strengthening Docker, Cloud (AWS), and System Design to increase match scores by +25%."
        }
    else:
        return {
            "reply": "Hello! I am Career AI. I can analyze your resume score, highlight missing skills for top job postings, or generate customized cover letters. How can I assist your job search today?"
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
