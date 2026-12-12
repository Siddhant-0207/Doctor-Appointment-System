# 🏥 CarePoint — Doctor Appointment & Smart Healthcare Platform

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express-v5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-INR_Payments-0C2340?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI_Triage-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

**CarePoint** is a full-stack Indian healthcare booking and clinic management platform localized with INR (`₹`) consultation fees (₹300–₹500) and clinics across Tier-1 and Tier-2 Indian cities. It combines a **Patient Web Portal**, a unified toggleable **Admin & Doctor Panel**, and a **Node.js + Socket.IO Backend** featuring AI symptom triage, a database-grounded Care Navigator chatbot, Razorpay checkout, and automated PDF prescription downloads.

> 📄 **Team Summary (Plain English):** Read [`PROJECT_OVERVIEW.txt`](./PROJECT_OVERVIEW.txt) for a simple, non-technical project walkthrough you can share directly with team members.  
> 📘 **Full Technical Reference:** Read [`PROJECT_DOCUMENTATION.md`](./PROJECT_DOCUMENTATION.md) for database schemas, API specs, and sequence diagrams.

---

## 📋 Table of Contents

- [Project Interface Preview](#-project-interface-preview)
- [Applications Overview](#-applications-overview)
- [Key Features](#-key-features)
- [AI Assistant Guide & Sample Questions](#-ai-assistant-guide--sample-questions)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start Guide](#-quick-start-guide)
- [Demo Login Credentials](#-demo-login-credentials)
- [Environment Variables](#-environment-variables)
- [API & Socket.IO Reference](#-api--socketio-reference)

---

## 📸 Project Interface Preview

### Patient Home Page (`http://localhost:5173`)
![CarePoint Patient Home](./docs/images/patient-home.png)

### Doctor Profile & Slot Booking (`₹` INR Consultation Fees)
![CarePoint Doctor Appointment Booking](./docs/images/patient-appointment-booking.png)

### AI Doctor Recommendation & Smart Care Navigator
<table>
  <tr>
    <td width="50%">
      <strong>AI Symptom Triage Modal</strong><br />
      <img src="./docs/images/patient-ai-triage.png" alt="AI Doctor Recommendation Modal" />
    </td>
    <td width="50%">
      <strong>Care Navigator AI Chatbot</strong><br />
      <img src="./docs/images/patient-care-navigator.png" alt="Smart Care Navigator Chatbot" />
    </td>
  </tr>
</table>

### Unified Admin & Doctor Toggleable Login (`http://localhost:5174`)
![CarePoint Admin and Doctor Toggleable Login](./docs/images/panel-login.png)

---

## 🏗 Applications Overview

| Application | Directory | Local URL | Purpose |
| :--- | :--- | :--- | :--- |
| **Patient Web Portal** | `frontend/` | `http://localhost:5173` | Browse doctors, book slots, use AI assistants, pay fees, download PDF Rx |
| **Admin & Doctor Panel** | `admin/` | `http://localhost:5174` | Toggleable `[ Admin \| Doctor ]` login, analytics, booking management, Rx writer |
| **Backend API & Socket.IO** | `backend/` | `http://localhost:5000` | REST endpoints, JWT auth, MongoDB Atlas, Gemini AI, Razorpay & PDFKit |

---

## ✨ Key Features

### 1. 🧑‍⚕️ Patient Web Portal (`frontend/`)
- **Indian Specialist Directory:** Filter 14 seeded specialists across **6 specialties** (`General physician`, `Gynecologist`, `Dermatologist`, `Pediatricians`, `Neurologist`, `Gastroenterologist`) in Indian Tier-1 & Tier-2 cities (`Bengaluru`, `Mumbai`, `New Delhi`, `Chennai`, `Hyderabad`, `Kolkata`, `Pune`, `Jaipur`, etc.).
- **Conflict-Free 7-Day Booking:** Book 30-minute slots from `10:00 AM` to `9:00 PM` backed by half-open interval conflict detection (`[start, end)`) so double-booking is prevented.
- **Flexible Payments (INR ₹):** Pay online via **Razorpay** (with automatic local simulation mode when API keys are omitted) or choose **Cash on Visit**.
- **Appointment Lifecycle:** Track status (`Upcoming`, `Completed`, `Cancelled`), reschedule to open slots, cancel bookings (freeing the slot immediately), and leave 1–5 star doctor reviews.
- **Official PDF Prescriptions:** One-click download of doctor-issued prescriptions rendered server-side via **PDFKit**.
- **Real-Time Alerts:** Instant toast notifications via **Socket.IO** when bookings are confirmed, paid, completed, cancelled, or when a prescription is uploaded.

### 2. 🩺 Doctor Panel (`admin/` — Doctor Mode)
- **Toggleable Role Login:** Switch cleanly between `Admin` and `Doctor` using the pill toggle switch or quick-switch link.
- **Earnings & Activity Dashboard:** Track total consultation earnings (`₹`), appointment counts, unique patients, and recent bookings with instant **Cancel (`✕`)** and **Complete (`✓`)** actions.
- **Appointments & Digital Rx Writer:** View `CASH` / `ONLINE` payment badges, patient ages, and write multi-medicine digital prescriptions (`+Rx`) with diagnosis, dosage, frequency, duration, and dietary advice.
- **Profile & Leave Management:** Edit consultation fee, clinic address, bio, and online availability status.

### 3. 👑 Admin Dashboard (`admin/` — Admin Mode)
- **Platform Metrics:** Monitor total Doctors, Appointments, Patients, Platform Revenue (`₹`), and Latest Bookings.
- **Master Appointments Table:** Audit every consultation across all doctors with calculated patient ages, fees, statuses, and admin cancellation controls.
- **Doctor Onboarding & Control:** Register new doctors (`Add Doctor`) with credentials and profile images, or toggle availability from `Doctors List`.

---

## 🤖 AI Assistant Guide & Sample Questions

CarePoint includes **two AI-powered tools** backed by **Google Gemini** (`@google/genai`) with automatic multi-model fallback and offline local triage/FAQ support:

1. **AI Triage / Doctor Recommendation** *(Navbar → `AI Triage` button)*  
   Describe symptoms in plain language and get matched to the right clinical specialty with a direct booking link:
   - *"Severe skin rash with intense itching on my arm for 3 days"* → **Dermatologist**
   - *"Throbbing headache, light sensitivity, and nausea since yesterday"* → **Neurologist**
   - *"Chronic acid reflux, stomach burning sensation after meals"* → **Gastroenterologist**
   - *"My 4-year-old child has fever, cough, and loss of appetite"* → **Pediatricians**

2. **Smart Care Navigator** *(Bottom-right floating `Care Navigator AI` chat widget)*  
   Grounded directly in live MongoDB doctors, platform rules, and your personal appointments:
   - *"Which doctors are available today and what are their fees?"*
   - *"Show me Gynecologists in Mumbai or New Delhi."*
   - *"What is my appointment status?"*
   - *"What is CarePoint's cancellation and rescheduling policy?"*

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & Admin** | React 19, Vite 8, Tailwind CSS v4, React Router v7, Axios, Lucide React, Socket.IO Client |
| **Backend API** | Node.js, Express 5, Mongoose 9, MongoDB Atlas, Socket.IO |
| **Auth & Security** | JSON Web Tokens (`jsonwebtoken`), `bcryptjs` |
| **AI & Documents** | Google Gemini API (`@google/genai`), `pdfkit` |
| **Payments** | Razorpay SDK (`razorpay`) — INR Checkout & HMAC-SHA256 verification |

---

## 📁 Project Structure

```text
Doctor appointment system/
├── docs/images/                # Real CarePoint UI screenshots used in README
├── PROJECT_OVERVIEW.txt        # Plain-English project guide for team sharing
├── PROJECT_DOCUMENTATION.md    # Full technical specs, ER & sequence diagrams, API reference
├── backend/                    # Express 5 + Socket.IO REST API (:5000)
│   ├── config/db.js            # MongoDB Atlas resilient connector
│   ├── controllers/            # Admin, Doctor, User, Appointment, Payment, Rx, Review, AI
│   ├── middlewares/            # authAdmin, authDoctor, authUser, optionalAuthUser
│   ├── models/                 # User, Doctor, Appointment, Prescription, Review schemas
│   ├── routes/                 # Modular Express routers
│   ├── scripts/                # seedDoctors.js, seedAppointments.js, cleanDbDoctors.js
│   ├── services/               # geminiService.js (AI Triage & Care Navigator)
│   ├── utils/slotConflict.js   # Half-open interval [start, end) overlap detection
│   └── server.js               # HTTP + Socket.IO entry point
├── frontend/                   # Patient Web Portal (:5173)
└── admin/                      # Unified Admin & Doctor Management Panel (:5174)
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js** `v18+` and **npm** `v9+`
- **MongoDB Atlas** cluster URI *(make sure your current IP is whitelisted in Atlas → Network Access)*

### 1. Install Dependencies & Start Backend (`:5000`)

```bash
cd backend
npm install
npm run dev
```
> You should see: `CarePoint server running on port 5000` and `MongoDB Connected: ...`

### 2. Seed Indian Doctors & Sample Appointments *(Recommended)*

```bash
cd backend
npm run seed                        # Seeds 14 Indian doctors (₹300–₹500)
node scripts/seedAppointments.js    # Seeds 4 sample patients & 6 appointments for demo
```

### 3. Start Patient Frontend (`:5173`)

Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```

### 4. Start Admin & Doctor Panel (`:5174`)

Open a third terminal:
```bash
cd admin
npm install
npm run dev
```

---

## 🔐 Demo Login Credentials

| Portal | URL | Role | Email | Password |
| :--- | :--- | :--- | :--- | :--- |
| **Admin Panel** | `http://localhost:5174` | Admin | `admin@carepoint.com` | `Admin@123` |
| **Doctor Panel** | `http://localhost:5174` *(toggle to Doctor)* | Doctor | `rajesh.sharma@carepoint.in` | `Doctor@123` |
| **Patient Portal** | `http://localhost:5173` | Patient | `avinash.kumar@example.com` | `Patient@123` |

> 💡 **Tip:** The Admin/Doctor login page at `http://localhost:5174` includes an **Auto-fill Credentials** link so you can sign in with one click.

---

## 🔑 Environment Variables

### `backend/.env`
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Default Admin Panel Login
ADMIN_EMAIL=admin@carepoint.com
ADMIN_PASSWORD=Admin@123

# Razorpay (Leave blank to enable automatic test payment simulation)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# Google Gemini AI (Leave blank to use built-in local triage & FAQ fallback)
GEMINI_API_KEY=your_gemini_api_key
```

### `frontend/.env` & `admin/.env`
```env
VITE_BACKEND_URL=http://localhost:5000
```

---

## 🔗 API & Socket.IO Reference

### Core REST Endpoints *(Full list in [PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md#7-complete-rest-api-specification))*

| Area | Method & Endpoint | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST /api/user/register` • `POST /api/user/login` | Public | Patient registration & login |
| **Admin Auth** | `POST /api/admin/login` | Public | Admin panel login |
| **Doctor Auth** | `POST /api/doctor/login` | Public | Doctor panel login |
| **Doctors** | `GET /api/doctor/list` • `GET /api/doctor/:docId` | Public | Browse specialists & slots |
| **Admin Ops** | `GET /api/admin/dashboard` • `POST /api/admin/add-doctor` • `GET /api/admin/appointments` | Admin | Metrics, add doctor, audit bookings |
| **Doctor Ops** | `GET /api/doctor/dashboard` • `GET /api/doctor/appointments` • `POST /api/doctor/update-profile` | Doctor | Earnings, queue, profile editor |
| **Booking** | `POST /api/appointment/book` • `GET /api/appointment/list` • `POST /api/appointment/cancel` • `POST /api/appointment/reschedule` | Patient | Book, view, cancel, reschedule |
| **Payments** | `POST /api/payment/razorpay` • `POST /api/payment/verify-razorpay` | Patient | Razorpay order & HMAC verification |
| **Rx (PDF)** | `POST /api/prescription/create` • `GET /api/prescription/:appointmentId/download` | Doctor / Public | Write Rx & download PDF |
| **Reviews** | `POST /api/review/add` • `GET /api/review/:docId` | Patient / Public | Rate & review completed visits |
| **AI** | `POST /api/ai/recommend` • `POST /api/ai/chat` | Public / Optional | Symptom triage & Care Navigator |

### Real-Time Socket.IO Events
- `join` — Client joins its user/doctor ID room on connection.
- Server-emitted events: `appointmentBooked`, `newAppointment`, `appointmentCompleted`, `appointmentCancelled`, `paymentConfirmed`, `prescriptionUploaded`.

---

## 📄 License

Licensed under the **ISC License**.
