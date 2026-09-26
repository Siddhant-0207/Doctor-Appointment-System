const express = require('express');
const { createRazorpayOrder, verifyRazorpayPayment } = require('../controllers/paymentController');
const authUser = require('../middlewares/authUser');

const paymentRouter = express.Router();

paymentRouter.post('/razorpay', authUser, createRazorpayOrder);
paymentRouter.post('/verify-razorpay', authUser, verifyRazorpayPayment);

module.exports = paymentRouter;
