import dns from 'dns';
import mongoose, { type Mongoose } from 'mongoose';
import ensureInitialProducts from '../utils/seedProducts.js';

const connectDB = async (): Promise<Mongoose | null> => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI is not set. Running without active MongoDB connection.');
    return null;
  }

  if (uri.startsWith('mongodb+srv://')) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }

  const conn = await mongoose.connect(uri);
  await ensureInitialProducts();
  return conn;
};

export default connectDB;
