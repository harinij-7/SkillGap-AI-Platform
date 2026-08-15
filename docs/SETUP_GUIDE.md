# SkillGap AI - Quick Start & Execution Guide

This guide outlines how to run the full SkillGap AI platform locally across all four core components: Node.js Backend, Python AI Service, React Website, and Flutter Mobile Application.

---

## Prerequisites

- **Node.js**: v18.0.0 or higher
- **Python**: v3.10 or higher
- **Flutter**: v3.10 or higher (for Android mobile app)

---

## 1. Run Node.js + Express Backend (`port 5000`)

```bash
cd backend
npm install
npx prisma db push
npm run prisma:seed
npm run dev
```
> Server running at: `http://localhost:5000`

---

## 2. Run Python FastAPI AI Microservice (`port 8000`)

```bash
cd ai-service
pip install -r requirements.txt
python -m app.main
```
> AI Microservice running at: `http://localhost:8000`

---

## 3. Run React Web Application (`port 3000`)

```bash
cd web
npm install
npm run dev
```
> Website running at: `http://localhost:3000`

---

## 4. Run Flutter Mobile App (Android Target)

```bash
cd mobile
flutter pub get
flutter run
```

---

## Default Credentials

### Candidate Account
- **Email**: `candidate@skillgap.ai`
- **Password**: `candidate123`

### Recruiter Company Account
- **Email**: `recruiter@techpulse.ai`
- **Password**: `company123`
