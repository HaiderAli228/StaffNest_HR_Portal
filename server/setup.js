import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const connectToDatabase = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URL);
        console.log(`✅ MongoDB connected: ${conn.connection.host}`);
        return true;
    } catch (error) {
        console.log('❌ MongoDB connection failed:', error.message);
        return false;
    }
};

const createAdminUser = async () => {
    try {
        // Check if admin user already exists
        const existingAdmin = await User.findOne({ email: 'admin@gmail.com' });

        if (existingAdmin) {
            console.log('✅ Admin user already exists');
            return;
        }

        // Create admin user
        const hashedPassword = await bcrypt.hash('admin123', 10);

        const adminUser = new User({
            name: 'Admin User',
            email: 'admin@gmail.com',
            password: hashedPassword,
            role: 'admin'
        });

        await adminUser.save();
        console.log('✅ Admin user created successfully');
        console.log('📧 Email: admin@gmail.com');
        console.log('🔑 Password: admin123');

    } catch (error) {
        console.log('❌ Error creating admin user:', error.message);
    }
};

const setupDatabase = async () => {
    console.log('🚀 Setting up database...');

    const connected = await connectToDatabase();
    if (!connected) {
        console.log('❌ Database setup failed');
        process.exit(1);
    }

    await createAdminUser();

    console.log('✅ Database setup completed');
    process.exit(0);
};

setupDatabase(); 