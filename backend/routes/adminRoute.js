const express = require('express');
const {
  addDoctor,
  allDoctors,
  changeDoctorAvailability,
  appointmentsAdmin,
  appointmentCancelAdmin,
  adminDashboard,
  allPatients
} = require('../controllers/adminController');
const authAdmin = require('../middlewares/authAdmin');

const adminRouter = express.Router();

adminRouter.post('/add-doctor', authAdmin, addDoctor);
adminRouter.get('/all-doctors', authAdmin, allDoctors);
adminRouter.post('/change-availability', authAdmin, changeDoctorAvailability);
adminRouter.get('/appointments', authAdmin, appointmentsAdmin);
adminRouter.post('/cancel-appointment', authAdmin, appointmentCancelAdmin);
adminRouter.get('/dashboard', authAdmin, adminDashboard);
adminRouter.get('/patients', authAdmin, allPatients);

module.exports = adminRouter;
