const jwt = require('jsonwebtoken');

// Doctor authentication middleware
const authDoctor = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'doctor' || !decoded.id) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }

    req.doctorUserId = decoded.id;
    req.doctorId = decoded.doctorId || null;
    next();
  } catch (error) {
    console.log(error);
    res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
  }
};

module.exports = authDoctor;
