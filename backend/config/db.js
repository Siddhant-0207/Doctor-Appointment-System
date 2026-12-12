const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn('⚠️ Warning: MONGODB_URI is not set in backend/.env. Server running in offline DB mode.');
      return;
    }
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('⚠️ Server will stay online, but database operations will fail until MongoDB connection is restored.');
  }
};

module.exports = connectDB;
