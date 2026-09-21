const express = require('express');
const { listDoctors, getDoctorById } = require('../controllers/doctorController');

const doctorRouter = express.Router();

doctorRouter.get('/list', listDoctors);
doctorRouter.get('/:docId', getDoctorById);

module.exports = doctorRouter;
