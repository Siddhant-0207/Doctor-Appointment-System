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
const { loginAdmin } = require('../controllers/userController');
const authAdmin = require('../middlewares/authAdmin');

const adminRouter = express.Router();

adminRouter.post('/login', loginAdmin);
adminRouter.post('/add-doctor', authAdmin, addDoctor);
adminRouter.get('/all-doctors', authAdmin, allDoctors);
adminRouter.post('/change-availability', authAdmin, changeDoctorAvailability);
adminRouter.get('/appointments', authAdmin, appointmentsAdmin);
adminRouter.get('/all-appointments', authAdmin, appointmentsAdmin);
adminRouter.post('/cancel-appointment', authAdmin, appointmentCancelAdmin);
adminRouter.get('/dashboard', authAdmin, adminDashboard);
adminRouter.get('/patients', authAdmin, allPatients);

module.exports = adminRouter;
