const jwt = require('jsonwebtoken');

// Admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }

    req.adminId = decoded.id || null;
    req.adminEmail = decoded.email || null;
    next();
  } catch (error) {
    console.log(error);
    res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
  }
};

module.exports = authAdmin;
