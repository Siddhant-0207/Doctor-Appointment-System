const jwt = require('jsonwebtoken');

// Admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    if (token_decode.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }
    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = authAdmin;
