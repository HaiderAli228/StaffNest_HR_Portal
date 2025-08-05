import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('❌ MongoDB connection failed:', error.message);
    console.log('💡 Please make sure MongoDB is running or use MongoDB Atlas');
    console.log('🔧 For now, the server will continue without database connection');
  }
};

export default connectToDatabase;