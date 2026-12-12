const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const doctorModel = require('../models/doctorModel');
const userModel = require('../models/userModel');
const appointmentModel = require('../models/appointmentModel');
const { removeBookedSlot } = require('../utils/slotConflict');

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

const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Missing Details' });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected. Please whitelist your IP in MongoDB Atlas (Network Access) or check MONGODB_URI in backend/.env.'
      });
    }

    const user = await userModel.findOne({ email, role: 'doctor' });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Doctor account not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const doctor = await doctorModel.findOne({ email });
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor profile not found' });
    }

    const token = jwt.sign(
      { id: user._id, doctorId: doctor._id, role: 'doctor' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      success: true,
      token,
      doctor: {
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        image: doctor.image,
        speciality: doctor.speciality,
        fees: doctor.fees,
        available: doctor.available
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const appointmentsDoctor = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const appointments = await appointmentModel
      .find({ doctorId })
      .sort({ date: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const appointmentComplete = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const { appointmentId } = req.body;

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.doctorId) !== String(doctorId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    appointment.isCompleted = true;
    await appointment.save();

    const io = req.app.get('io');
    if (io) {
      io.to(String(appointment.userId)).emit('appointmentCompleted', {
        appointmentId: appointment._id,
        message: 'Your appointment has been marked completed'
      });
    }

    res.status(200).json({ success: true, message: 'Appointment completed' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const appointmentCancelDoctor = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const { appointmentId } = req.body;

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.doctorId) !== String(doctorId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    appointment.cancelled = true;
    await appointment.save();

    const doctor = await doctorModel.findById(doctorId);
    if (doctor) {
      const updatedSlots = removeBookedSlot(
        doctor.slots_booked || {},
        appointment.slotDate,
        appointment.slotTime
      );
      await doctorModel.findByIdAndUpdate(doctorId, { slots_booked: updatedSlots });
    }

    const io = req.app.get('io');
    if (io) {
      io.to(String(appointment.userId)).emit('appointmentCancelled', {
        appointmentId: appointment._id,
        message: 'Your appointment was cancelled by doctor'
      });
    }

    res.status(200).json({ success: true, message: 'Appointment cancelled' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const doctorDashboard = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const appointments = await appointmentModel.find({ doctorId });

    let earnings = 0;
    const patientIds = new Set();

    appointments.forEach((item) => {
      if (item.isCompleted || item.payment) {
        earnings += item.amount || 0;
      }
      if (item.userId) {
        patientIds.add(String(item.userId));
      }
    });

    const latestAppointments = await appointmentModel
      .find({ doctorId })
      .sort({ date: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      dashData: {
        earnings,
        appointments: appointments.length,
        patients: patientIds.size,
        latestAppointments
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const doctorProfile = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const profile = await doctorModel.findById(doctorId).select('-slots_booked');
    res.status(200).json({ success: true, profile, profileData: profile });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDoctorProfile = async (req, res) => {
  try {
    const doctorId = req.doctorId;
    const { fees, address, available, about } = req.body;

    const updates = {};
    if (fees !== undefined) updates.fees = Number(fees);
    if (address !== undefined) updates.address = address;
    if (available !== undefined) updates.available = available;
    if (about !== undefined) updates.about = about;

    await doctorModel.findByIdAndUpdate(doctorId, updates);
    res.status(200).json({ success: true, message: 'Profile updated successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  listDoctors,
  getDoctorById,
  loginDoctor,
  appointmentsDoctor,
  appointmentComplete,
  appointmentCancelDoctor,
  doctorDashboard,
  doctorProfile,
  updateDoctorProfile
};
