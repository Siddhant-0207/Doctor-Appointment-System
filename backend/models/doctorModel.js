const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  speciality: { type: String, required: true },
  degree: { type: String, required: true },
  experience: { type: String, required: true },
  about: { type: String, required: true },
  fees: { type: Number, required: true },
  available: { type: Boolean, default: true },
  slots_booked: { type: Object, default: {} }, // e.g. { "2026-10-10": ["10:00 AM", "10:30 AM"] }
  ratings: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 }
}, {
  timestamps: true
});

const doctorModel = mongoose.model('doctor', doctorSchema);
module.exports = doctorModel;
