import mongoose from 'mongoose';

let dbConnected = false;
let memoryFallbackActive = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lunar_shantushti';
  const allowFallback = process.env.ALLOW_MEMORY_FALLBACK === 'true';

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3500,
    });
    dbConnected = true;
    memoryFallbackActive = false;
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    dbConnected = false;
    if (allowFallback) {
      memoryFallbackActive = true;
      console.warn(
        `MongoDB unreachable (${err.message}). Running with in-memory fallback store for local development.`
      );
    } else {
      console.error(`MongoDB connection failed: ${err.message}`);
      throw err;
    }
  }
};

export const isDbConnected = () => dbConnected && mongoose.connection.readyState === 1;
export const isMemoryFallback = () => memoryFallbackActive;
