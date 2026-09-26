# CarePoint Admin & Doctor Portal

This is the unified Admin and Doctor portal for **CarePoint — Doctor Appointment System**, built with React 19, Vite, and Tailwind CSS v4.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env` file in the `admin` folder:
```env
VITE_BACKEND_URL=http://localhost:5000
```

### 3. Start Development Server
```bash
npm run dev
```
Application will run on `http://localhost:5174`.

## 👥 Portal Roles & Views

- **Admin View**:
  - Global Dashboard with aggregate stats (Total Doctors, Appointments, Patients, Earnings).
  - Add New Doctor with image, credentials, specialty, and pricing.
  - Doctors List & availability toggles.
  - All Appointments management.

- **Doctor View**:
  - Doctor Dashboard with earnings and appointment metrics.
  - Doctor Appointments view to complete/cancel bookings and generate digital prescriptions.
  - Doctor Profile view to edit fees, bio, address, and online status.

## 🛠 Tech Stack
- **React 19**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router v7**
- **Lucide Icons**
