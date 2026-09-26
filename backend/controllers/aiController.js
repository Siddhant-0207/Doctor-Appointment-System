const { recommendSpeciality, smartCareNavigator } = require('../services/geminiService');

const getDoctorRecommendation = async (req, res) => {
  try {
    const { symptoms } = req.body;
    if (!symptoms) {
      return res.status(400).json({ success: false, message: 'Please provide symptoms description' });
    }

    const result = await recommendSpeciality(symptoms);
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const chatCareNavigator = async (req, res) => {
  try {
    const { message, history } = req.body;
    const userId = req.userId || null;

    if (!message) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    const result = await smartCareNavigator({ message, history, userId });
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDoctorRecommendation,
  chatCareNavigator
};
