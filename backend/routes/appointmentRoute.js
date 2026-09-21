const express = require('express');
const {
  bookAppointment,
  listUserAppointments,
  cancelAppointment,
  rescheduleAppointment
} = require('../controllers/appointmentController');
const authUser = require('../middlewares/authUser');

const appointmentRouter = express.Router();

appointmentRouter.post('/book', authUser, bookAppointment);
appointmentRouter.get('/list', authUser, listUserAppointments);
appointmentRouter.post('/cancel', authUser, cancelAppointment);
appointmentRouter.post('/reschedule', authUser, rescheduleAppointment);

module.exports = appointmentRouter;
