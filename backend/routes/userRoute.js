const express = require('express');
const { registerUser, loginUser, loginAdmin } = require('../controllers/userController');
const authUser = require('../middlewares/authUser');

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin-login', loginAdmin);

module.exports = userRouter;
