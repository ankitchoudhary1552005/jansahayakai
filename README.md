# Jan Sahayak AI – Intelligent Citizen Service and Scheme Recommendation Platform

Jan Sahayak AI is a modern citizen service platform designed to provide intelligent access to government services and welfare schemes.

---

## 🚀 Quick Start Guide

### 1. Backend REST API (Express / Node.js)
```bash
cd backend
npm install
npm start
```
- API Base URL: `http://localhost:8081/api`
- Health Check: `http://localhost:8081/api/health`

### 2. AI Service (Python FastAPI)
```bash
cd ai_service
pip install -r requirements.txt
python main.py
```
- FastAPI Docs: `http://localhost:8000/docs`

### 3. Frontend Web Application (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
- Web Application URL: `http://localhost:3000`

---

## 🔑 Demo Account Credentials

| User Role | Email | Password | Features Accessible |
| :--- | :--- | :--- | :--- |
| **Citizen** | `citizen@jansahayak.in` | `password123` | AI Scheme Recommender, Personal Profile, Grievance Submission, Live Tracking |
| **Nodal Officer** | `officer@jansahayak.in` | `password123` | Review Grievance Complaints, Change Status (Under Review / Resolved), Citizen Communication |
| **Administrator** | `admin@jansahayak.in` | `password123` | Executive Analytics Dashboard, District Heatmaps, CSV Report Export, System Statistics |

---

## 🏛️ System Architecture

```
Users (Citizens / Officers / Admins)
              │
    React Frontend (Vite + Lucide + Glassmorphism UI)
              │
    Spring Boot / Node.js Express REST API
              │
  ┌───────────┴───────────┐
  │                       │
SQLite / DB         AI Service (FastAPI)
(Schemes, Users,   ├── Scheme Match Engine
 Grievances)       └── Multi-lingual Chatbot
```

---

## 📋 Features Overview

1. **Authentication (FR-1 & FR-2)**: JWT-based secure user registration, multi-role login (Citizen, Officer, Admin) with instant 1-click demo login buttons.
2. **Citizen Dashboard (FR-3)**: Profile management, active grievance status timeline, recommended schemes summary, live news notifications.
3. **AI Scheme Recommendation Engine (FR-4)**: Calculates eligibility match scores ($0-100\%$) based on Age, Gender, Occupation, Income Category, Social Category, State, and Family Details.
4. **AI Chat Assistant (FR-5)**: Floating multi-lingual chatbot with speech-to-text / voice output support answering queries on PM-KISAN, Scholarships, Ayushman Bharat, PMAY, and Mudra loans.
5. **Grievance Management (FR-6)**: Citizen complaint submission with auto-generated Ticket IDs (e.g. `GRV-2026-8941`), timeline tracker, and Officer review workflow.
6. **Analytics Dashboard (FR-7)**: Executive interactive charts (Recharts) displaying user counts, clearance rates, scheme recommendations by category, and district-wise usage reports.
