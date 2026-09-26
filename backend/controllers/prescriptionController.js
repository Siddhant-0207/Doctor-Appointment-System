const PDFDocument = require('pdfkit');
const prescriptionModel = require('../models/prescriptionModel');
const appointmentModel = require('../models/appointmentModel');
const doctorModel = require('../models/doctorModel');

const createPrescription = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const { appointmentId, diagnosis, medicines, advice } = req.body;

    if (!appointmentId || !diagnosis || !medicines || !Array.isArray(medicines) || medicines.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing prescription details' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.doctorId) !== String(doctorId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const doctor = await doctorModel.findById(doctorId);
    const doctorName = doctor ? doctor.name : appointment.doctorData?.name || 'Doctor';
    const patientName = appointment.userData?.name || 'Patient';

    let prescription = await prescriptionModel.findOne({ appointmentId });
    if (prescription) {
      prescription.diagnosis = diagnosis;
      prescription.medicines = medicines;
      prescription.advice = advice || '';
      await prescription.save();
    } else {
      prescription = await prescriptionModel.create({
        appointmentId,
        doctorId,
        userId: appointment.userId,
        doctorName,
        patientName,
        diagnosis,
        medicines,
        advice: advice || ''
      });
    }

    appointment.hasPrescription = true;
    await appointment.save();

    const io = req.app.get('io');
    if (io) {
      io.to(String(appointment.userId)).emit('prescriptionUploaded', {
        appointmentId,
        message: 'Your doctor has uploaded a prescription'
      });
    }

    res.status(200).json({ success: true, message: 'Prescription saved', prescription });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getPrescription = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const prescription = await prescriptionModel.findOne({ appointmentId });
    if (!prescription) {
      return res.status(404).json({ success: false, message: 'Prescription not found' });
    }
    res.status(200).json({ success: true, prescription });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const downloadPrescriptionPdf = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const prescription = await prescriptionModel.findOne({ appointmentId });
    if (!prescription) {
      return res.status(404).json({ success: false, message: 'Prescription not found' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    const doc = new PDFDocument({ margin: 50 });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=prescription_${appointmentId}.pdf`);

    doc.pipe(res);

    doc.fontSize(22).fillColor('#5f6fff').text('CarePoint Health Clinic', { align: 'left' });
    doc.fontSize(10).fillColor('#666666').text('Smart Healthcare & Doctor Appointment System', { align: 'left' });
    doc.moveDown();

    doc.strokeColor('#5f6fff').lineWidth(1.5).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
    doc.moveDown();

    doc.fillColor('#111827').fontSize(12);
    doc.text(`Doctor: ${prescription.doctorName}`);
    if (appointment?.doctorData?.speciality) {
      doc.fontSize(10).fillColor('#666666').text(`Speciality: ${appointment.doctorData.speciality} (${appointment.doctorData.degree || 'MBBS'})`);
    }

    doc.moveDown(0.5);
    doc.fontSize(12).fillColor('#111827').text(`Patient: ${prescription.patientName}`);
    doc.fontSize(10).fillColor('#666666').text(`Date: ${new Date(prescription.date).toLocaleDateString()}`);
    doc.moveDown();

    doc.strokeColor('#e5e7eb').lineWidth(1).moveTo(50, doc.y).lineTo(550, doc.y).stroke();
    doc.moveDown();

    doc.fontSize(13).fillColor('#111827').text('Diagnosis:', { underline: true });
    doc.fontSize(11).fillColor('#374151').text(prescription.diagnosis);
    doc.moveDown();

    doc.fontSize(13).fillColor('#111827').text('Rx / Prescribed Medicines:', { underline: true });
    doc.moveDown(0.5);

    prescription.medicines.forEach((med, idx) => {
      doc.fontSize(11).fillColor('#111827').text(`${idx + 1}. ${med.name} — ${med.dosage}`);
      doc.fontSize(10).fillColor('#4b5563').text(`   Frequency: ${med.frequency} | Duration: ${med.duration}`);
      if (med.instructions) {
        doc.fontSize(9).fillColor('#6b7280').text(`   Note: ${med.instructions}`);
      }
      doc.moveDown(0.3);
    });

    if (prescription.advice) {
      doc.moveDown();
      doc.fontSize(13).fillColor('#111827').text('Doctor Advice / Instructions:', { underline: true });
      doc.fontSize(11).fillColor('#374151').text(prescription.advice);
    }

    doc.moveDown(2);
    doc.fontSize(9).fillColor('#9ca3af').text('This is a digitally generated medical prescription issued via CarePoint Health Platform.', { align: 'center' });

    doc.end();
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createPrescription,
  getPrescription,
  downloadPrescriptionPdf
};
