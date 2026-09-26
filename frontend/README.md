# CarePoint Patient Portal Frontend

This is the patient-facing web application for **CarePoint — Doctor Appointment System**, built with React 19, Vite, and Tailwind CSS v4.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the `frontend` folder:
```env
VITE_BACKEND_URL=http://localhost:5000
```

### 3. Start Development Server
```bash
npm run dev
```
Application will run on `http://localhost:5173`.

## 🛠 Tech Stack
- **React 19**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router v7**
- **Lucide Icons**
- **Stripe & Razorpay JS SDKs**
- **Socket.io Client**

## 📄 Main Pages
- `Home.jsx`: Hero banner, specialty menu, top doctors, registration banner.
- `Doctors.jsx`: Filterable doctor list by specialty.
- `Appointment.jsx`: Doctor details, slot picker, and booking mechanism.
- `MyAppointments.jsx`: Patient dashboard to view appointments, make online payments, cancel bookings, and download PDF prescriptions.
- `MyProfile.jsx`: User profile editor with avatar upload.
