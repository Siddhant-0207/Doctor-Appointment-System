# CarePoint Backend API

RESTful API and Real-Time WebSocket Server for **CarePoint — Doctor Appointment System**.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your configuration:
```bash
cp .env.example .env
```

### 3. Seed Database (Optional)
To populate sample doctors into MongoDB:
```bash
npm run seed
```

### 4. Run Development Server
```bash
npm run dev
```
Backend will start on `http://localhost:5000`.

## ⚙️ Core Modules & Controllers
- `userController`: User registration, login, profile management.
- `doctorController`: Doctor listing, profile updates, availability toggling.
- `adminController`: Admin authentication, doctor onboarding, system analytics.
- `appointmentController`: Slot reservation, booking management, status changes.
- `prescriptionController`: Writing digital prescriptions & generating PDF invoices/prescriptions.
- `aiController`: Symptom analysis using Google Gemini API.
- `paymentController`: Integration with Stripe & Razorpay gateways.
