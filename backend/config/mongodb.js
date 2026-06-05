import mongoose from 'mongoose';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      console.log('✅ DB Connected');
    });

    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
  } catch (error) {
    console.error('❌ MongoDB Error:', error);
    process.exit(1);
  }
};

export default connectDB;