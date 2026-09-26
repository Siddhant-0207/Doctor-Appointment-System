const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');
const { removeBookedSlot } = require('../utils/slotConflict');

const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
      location,
      image
    } = req.body;

    if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees) {
      return res.status(400).json({ success: false, message: 'Missing details' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }

    const existingUser = await userModel.findOne({ email });
    const existingDoctor = await doctorModel.findOne({ email });
    if (existingUser || existingDoctor) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const parsedAddress = typeof address === 'string' ? JSON.parse(address) : (address || { line1: '', line2: '' });

    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
      role: 'doctor',
      image: image || ''
    });

    const doctor = await doctorModel.create({
      userId: user._id,
      name,
      email,
      image: image || '',
      speciality,
      degree,
      experience,
      about,
      fees: Number(fees),
      address: parsedAddress,
      location: location || '',
      available: true,
      slots_booked: {}
    });

    res.status(201).json({ success: true, message: 'Doctor added successfully', doctor });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).sort({ createdAt: -1 });
    res.status(200).json({ success: true, doctors });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const changeDoctorAvailability = async (req, res) => {
  try {
    const { docId } = req.body;
    if (!docId) {
      return res.status(400).json({ success: false, message: 'Doctor id is required' });
    }

    const doctor = await doctorModel.findById(docId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    doctor.available = !doctor.available;
    await doctor.save();

    res.status(200).json({ success: true, message: 'Availability changed', available: doctor.available });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const appointmentsAdmin = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({}).sort({ date: -1 });
    res.status(200).json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const appointmentCancelAdmin = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    if (!appointmentId) {
      return res.status(400).json({ success: false, message: 'Appointment id is required' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    if (appointment.cancelled) {
      return res.status(400).json({ success: false, message: 'Already cancelled' });
    }

    appointment.cancelled = true;
    await appointment.save();

    const doctor = await doctorModel.findById(appointment.doctorId);
    if (doctor) {
      const updatedSlots = removeBookedSlot(
        doctor.slots_booked || {},
        appointment.slotDate,
        appointment.slotTime
      );
      await doctorModel.findByIdAndUpdate(doctor._id, { slots_booked: updatedSlots });
    }

    const io = req.app.get('io');
    if (io) {
      io.to(String(appointment.userId)).emit('appointmentCancelled', {
        appointmentId: appointment._id
      });
    }

    res.status(200).json({ success: true, message: 'Appointment cancelled by admin' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const adminDashboard = async (req, res) => {
  try {
    const doctorsCount = await doctorModel.countDocuments();
    const appointmentsCount = await appointmentModel.countDocuments();
    const patientsCount = await userModel.countDocuments({ role: 'patient' });

    const completedOrPaid = await appointmentModel.find({
      $or: [{ payment: true }, { isCompleted: true }]
    });
    const totalEarnings = completedOrPaid.reduce((acc, curr) => acc + (curr.amount || 0), 0);

    const latestAppointments = await appointmentModel.find({}).sort({ date: -1 }).limit(5);

    res.status(200).json({
      success: true,
      dashData: {
        doctors: doctorsCount,
        appointments: appointmentsCount,
        patients: patientsCount,
        earnings: totalEarnings,
        latestAppointments
      }
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const allPatients = async (req, res) => {
  try {
    const patients = await userModel.find({ role: 'patient' }).select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, patients });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addDoctor,
  allDoctors,
  changeDoctorAvailability,
  appointmentsAdmin,
  appointmentCancelAdmin,
  adminDashboard,
  allPatients
};
