const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'appointment', required: true, unique: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'doctor', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  doctorName: { type: String, required: true },
  patientName: { type: String, required: true },
  diagnosis: { type: String, required: true },
  medicines: [
    {
      name: { type: String, required: true },
      dosage: { type: String, required: true },
      frequency: { type: String, required: true },
      duration: { type: String, required: true },
      instructions: { type: String, default: '' }
    }
  ],
  advice: { type: String, default: '' },
  date: { type: Number, default: () => Date.now() }
}, {
  timestamps: true
});

const prescriptionModel = mongoose.models.prescription || mongoose.model('prescription', prescriptionSchema);
module.exports = prescriptionModel;
