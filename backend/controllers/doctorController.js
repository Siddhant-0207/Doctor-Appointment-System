const doctorModel = require('../models/doctorModel');

/**
 * Public: list doctors with optional filters
 * Query: speciality, location, available, minRating, search
 */
const listDoctors = async (req, res) => {
  try {
    const { speciality, location, available, minRating, search } = req.query;
    const filter = {};

    if (speciality) {
      filter.speciality = speciality;
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (available === 'true') {
      filter.available = true;
    } else if (available === 'false') {
      filter.available = false;
    }
    if (minRating) {
      filter.ratings = { $gte: Number(minRating) };
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { speciality: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    const doctors = await doctorModel.find(filter).select('-slots_booked');
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Public: single doctor by id (includes slots_booked for availability UI)
 */
const getDoctorById = async (req, res) => {
  try {
    const { docId } = req.params;
    const doctor = await doctorModel.findById(docId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.status(200).json({ success: true, doctor });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { listDoctors, getDoctorById };
