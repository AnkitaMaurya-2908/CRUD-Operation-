const mongoose = require('mongoose');

async function connectDB() {
  try {
    const dbUrl = 'mongodb://localhost:27017/mydatabase'; // Local MongoDB

    await mongoose.connect(dbUrl);
    console.log('MongoDB connected successfully!');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1); // Exit process on connection failure
  }
}

// connectDB(); 
module.exports = connectDB;
