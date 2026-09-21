const express = require('express');
const {
  registerUser,
  loginUser,
  loginAdmin,
  getProfile,
  updateProfile
} = require('../controllers/userController');
const authUser = require('../middlewares/authUser');

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin-login', loginAdmin);

userRouter.get('/get-profile', authUser, getProfile);
userRouter.post('/update-profile', authUser, updateProfile);

module.exports = userRouter;
