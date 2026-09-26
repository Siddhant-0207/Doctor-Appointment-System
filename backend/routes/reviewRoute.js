const express = require('express');
const { addReview, getDoctorReviews } = require('../controllers/reviewController');
const authUser = require('../middlewares/authUser');

const reviewRouter = express.Router();

reviewRouter.post('/add', authUser, addReview);
reviewRouter.get('/:docId', getDoctorReviews);

module.exports = reviewRouter;
