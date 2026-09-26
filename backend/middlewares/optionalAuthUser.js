const jwt = require('jsonwebtoken');

const optionalAuthUser = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded && decoded.id) {
        req.userId = decoded.id;
        req.userRole = decoded.role || 'patient';
      }
    }
    next();
  } catch (error) {
    next();
  }
};

module.exports = optionalAuthUser;
