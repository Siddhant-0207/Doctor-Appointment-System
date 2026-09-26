const crypto = require('crypto');
const Razorpay = require('razorpay');
const appointmentModel = require('../models/appointmentModel');

const getRazorpayInstance = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return null;
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
};

const createRazorpayOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    if (!appointmentId) {
      return res.status(400).json({ success: false, message: 'Appointment ID required' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.userId) !== String(userId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (appointment.cancelled) {
      return res.status(400).json({ success: false, message: 'Cannot pay for cancelled appointment' });
    }
    if (appointment.payment) {
      return res.status(400).json({ success: false, message: 'Appointment is already paid' });
    }

    const razorpay = getRazorpayInstance();
    if (!razorpay) {
      appointment.payment = true;
      await appointment.save();
      return res.status(200).json({
        success: true,
        isSimulated: true,
        message: 'Payment simulated successfully (RAZORPAY keys not configured in .env)'
      });
    }

    const options = {
      amount: Math.round(Number(appointment.amount) * 100),
      currency: 'INR',
      receipt: String(appointment._id)
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json({ success: true, order, keyId: process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const verifyRazorpayPayment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!appointmentId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing payment verification details' });
    }

    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    if (String(appointment.userId) !== String(userId)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification failed' });
    }

    appointment.payment = true;
    await appointment.save();

    const io = req.app.get('io');
    if (io) {
      io.to(String(userId)).emit('paymentConfirmed', {
        appointmentId,
        message: 'Payment received successfully'
      });
    }

    res.status(200).json({ success: true, message: 'Payment verified and updated' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createRazorpayOrder,
  verifyRazorpayPayment
};
