const appointmentModel = require('../models/appointmentModel');
const doctorModel = require('../models/doctorModel');
const userModel = require('../models/userModel');
const {
  hasSlotConflict,
  addBookedSlot,
  removeBookedSlot
} = require('../utils/slotConflict');

/**
 * CarePoint — Book an appointment (patient)
 * Body: { docId, slotDate, slotTime }
 */
const bookAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { docId, slotDate, slotTime } = req.body;

    if (!docId || !slotDate || !slotTime) {
      return res.status(400).json({ success: false, message: 'Missing booking details' });
    }

    const doctor = await doctorModel.findById(docId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    if (!doctor.available) {
      return res.status(400).json({ success: false, message: 'Doctor is not available' });
    }

    // DSA: interval overlap / double-booking prevention
    const conflictCheck = hasSlotConflict(slotDate, slotTime, doctor.slots_booked || {});
    if (conflictCheck.conflict) {
      return res.status(409).json({
        success: false,
        message: conflictCheck.reason || 'Slot not available'
      });
    }

    const user = await userModel.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Mark slot booked first (optimistic lock via re-check pattern)
    const updatedSlots = addBookedSlot(doctor.slots_booked || {}, slotDate, slotTime);
    // Re-read conflict under update — use findOneAndUpdate only if slot still free
    const dayList = (doctor.slots_booked && doctor.slots_booked[slotDate]) || [];
    if (dayList.includes(slotTime)) {
      return res.status(409).json({ success: false, message: 'Slot just got booked. Try another.' });
    }

    await doctorModel.findByIdAndUpdate(docId, { slots_booked: updatedSlots });

    const doctorData = {
      _id: doctor._id,
      name: doctor.name,
      image: doctor.image,
      speciality: doctor.speciality,
      degree: doctor.degree,
      fees: doctor.fees,
      address: doctor.address,
      location: doctor.location
    };

    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      image: user.image,
      phone: user.phone,
      address: user.address
    };

    const appointment = await appointmentModel.create({
      userId,
      doctorId: doctor._id,
      slotDate,
      slotTime,
      userData,
      doctorData,
      amount: doctor.fees,
      date: Date.now(),
      cancelled: false,
      payment: false,
      isCompleted: false
    });

    // Real-time notify (rooms joined by user/doctor id)
    const io = req.app.get('io');
    if (io) {
      io.to(String(userId)).emit('appointmentBooked', {
        message: 'Appointment booked successfully on CarePoint',
        appointmentId: appointment._id
      });
      if (doctor.userId) {
        io.to(String(doctor.userId)).emit('newAppointment', {
          message: 'New appointment received',
          appointmentId: appointment._id
        });
      }
    }

    res.status(201).json({
      success: true,
      message: 'Appointment booked',
      appointment
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * List appointments for logged-in patient
 */
const listUserAppointments = async (req, res) => {
  try {
    const userId = req.userId;
    const appointments = await appointmentModel
      .find({ userId })
      .sort({ date: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Cancel appointment (patient)
 * Policy: cannot cancel if already completed; frees the slot back to doctor
 */
const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    if (!appointmentId) {
      return res.status(400).json({ success: false, message: 'Appointment id required' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.userId) !== String(userId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (appointment.cancelled) {
      return res.status(400).json({ success: false, message: 'Already cancelled' });
    }
    if (appointment.isCompleted) {
      return res.status(400).json({ success: false, message: 'Completed appointments cannot be cancelled' });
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
      io.to(String(userId)).emit('appointmentCancelled', {
        appointmentId: appointment._id
      });
    }

    res.status(200).json({ success: true, message: 'Appointment cancelled' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * Reschedule appointment (patient)
 * Policy: not cancelled, not completed; new slot must be conflict-free
 * Body: { appointmentId, slotDate, slotTime }
 */
const rescheduleAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId, slotDate, slotTime } = req.body;

    if (!appointmentId || !slotDate || !slotTime) {
      return res.status(400).json({ success: false, message: 'Missing reschedule details' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.userId) !== String(userId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (appointment.cancelled || appointment.isCompleted) {
      return res.status(400).json({ success: false, message: 'Cannot reschedule this appointment' });
    }

    const doctor = await doctorModel.findById(appointment.doctorId);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    // Free old slot first in a working copy, then check new slot
    let workingSlots = removeBookedSlot(
      doctor.slots_booked || {},
      appointment.slotDate,
      appointment.slotTime
    );

    const conflictCheck = hasSlotConflict(slotDate, slotTime, workingSlots);
    if (conflictCheck.conflict) {
      return res.status(409).json({
        success: false,
        message: conflictCheck.reason || 'New slot not available'
      });
    }

    workingSlots = addBookedSlot(workingSlots, slotDate, slotTime);
    await doctorModel.findByIdAndUpdate(doctor._id, { slots_booked: workingSlots });

    appointment.slotDate = slotDate;
    appointment.slotTime = slotTime;
    appointment.date = Date.now();
    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment rescheduled',
      appointment
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  bookAppointment,
  listUserAppointments,
  cancelAppointment,
  rescheduleAppointment
};
