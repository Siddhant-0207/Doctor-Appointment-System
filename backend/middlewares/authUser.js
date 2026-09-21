const jwt = require('jsonwebtoken');

// Patient / general user authentication middleware
const authUser = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.id) {
      return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    }

    // Prefer req.userId so we never mutate req.body on GET requests
    req.userId = decoded.id;
    req.userRole = decoded.role || 'patient';
    if (req.body && typeof req.body === 'object') {
      req.body.userId = decoded.id;
    }
    next();
  } catch (error) {
    console.log(error);
    res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
  }
};

module.exports = authUser;
