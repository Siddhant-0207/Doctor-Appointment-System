const express = require('express');
const {
  listDoctors,
  getDoctorById,
  loginDoctor,
  appointmentsDoctor,
  appointmentComplete,
  appointmentCancelDoctor,
  doctorDashboard,
  doctorProfile,
  updateDoctorProfile
} = require('../controllers/doctorController');
const authDoctor = require('../middlewares/authDoctor');

const doctorRouter = express.Router();

doctorRouter.get('/list', listDoctors);
doctorRouter.post('/login', loginDoctor);
doctorRouter.get('/appointments', authDoctor, appointmentsDoctor);
doctorRouter.post('/complete-appointment', authDoctor, appointmentComplete);
doctorRouter.post('/cancel-appointment', authDoctor, appointmentCancelDoctor);
doctorRouter.get('/dashboard', authDoctor, doctorDashboard);
doctorRouter.get('/profile', authDoctor, doctorProfile);
doctorRouter.post('/update-profile', authDoctor, updateDoctorProfile);
doctorRouter.get('/:docId', getDoctorById);

module.exports = doctorRouter;
