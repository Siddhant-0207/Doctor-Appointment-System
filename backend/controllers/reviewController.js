const reviewModel = require('../models/reviewModel');
const appointmentModel = require('../models/appointmentModel');
const doctorModel = require('../models/doctorModel');
const userModel = require('../models/userModel');

const addReview = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId, rating, review } = req.body;

    if (!appointmentId || !rating || !review) {
      return res.status(400).json({ success: false, message: 'Missing review details' });
    }

    const numericRating = Number(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.userId) !== String(userId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (!appointment.isCompleted) {
      return res.status(400).json({ success: false, message: 'You can only review completed appointments' });
    }

    const existingReview = await reviewModel.findOne({ appointmentId });
    if (existingReview) {
      return res.status(409).json({ success: false, message: 'Review already submitted for this appointment' });
    }

    const user = await userModel.findById(userId);

    const newReview = await reviewModel.create({
      appointmentId,
      doctorId: appointment.doctorId,
      userId,
      userName: user ? user.name : 'Patient',
      userImage: user ? user.image : '',
      rating: numericRating,
      review
    });

    appointment.isReviewed = true;
    await appointment.save();

    const doctorReviews = await reviewModel.find({ doctorId: appointment.doctorId });
    const totalRating = doctorReviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = Number((totalRating / doctorReviews.length).toFixed(1));

    await doctorModel.findByIdAndUpdate(appointment.doctorId, {
      ratings: avgRating,
      reviewsCount: doctorReviews.length
    });

    res.status(201).json({ success: true, message: 'Review added', review: newReview });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDoctorReviews = async (req, res) => {
  try {
    const { docId } = req.params;
    const reviews = await reviewModel.find({ doctorId: docId }).sort({ date: -1 });
    res.status(200).json({ success: true, reviews });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addReview,
  getDoctorReviews
};
