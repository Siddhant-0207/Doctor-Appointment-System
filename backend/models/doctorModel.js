const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  image: { type: String, default: '' },
  speciality: { type: String, required: true },
  degree: { type: String, required: true },
  experience: { type: String, required: true },
  about: { type: String, required: true },
  fees: { type: Number, required: true },
  address: {
    type: Object,
    default: { line1: '', line2: '' }
  },
  // Used for search/filter (city / clinic area)
  location: { type: String, default: '' },
  available: { type: Boolean, default: true },
  // e.g. { "21_9_2026": ["10:00 AM", "10:30 AM"] }
  slots_booked: { type: Object, default: {} },
  ratings: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 }
}, {
  timestamps: true
});

const doctorModel = mongoose.models.doctor || mongoose.model('doctor', doctorSchema);
module.exports = doctorModel;
