const express = require('express');
const {
  createPrescription,
  getPrescription,
  downloadPrescriptionPdf
} = require('../controllers/prescriptionController');
const authDoctor = require('../middlewares/authDoctor');
const authUser = require('../middlewares/authUser');

const prescriptionRouter = express.Router();

prescriptionRouter.post('/create', authDoctor, createPrescription);
prescriptionRouter.get('/:appointmentId', getPrescription);
prescriptionRouter.get('/:appointmentId/download', downloadPrescriptionPdf);

module.exports = prescriptionRouter;
