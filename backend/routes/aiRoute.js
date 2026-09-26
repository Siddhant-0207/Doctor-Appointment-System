const express = require('express');
const { getDoctorRecommendation, chatCareNavigator } = require('../controllers/aiController');
const optionalAuthUser = require('../middlewares/optionalAuthUser');

const aiRouter = express.Router();

aiRouter.post('/recommend', getDoctorRecommendation);
aiRouter.post('/chat', optionalAuthUser, chatCareNavigator);

module.exports = aiRouter;
