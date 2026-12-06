const dns = require('dns');
const mongoose = require('mongoose');
const ensureInitialProducts = require('../utils/seedProducts');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI is not set. Running without active MongoDB connection.');
    return null;
  }

  if (uri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
  await ensureInitialProducts();
  return conn;
};

module.exports = connectDB;
