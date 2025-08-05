import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// Simple in-memory user for testing (no MongoDB required)
const testUser = {
  _id: '66e7d2d5975e556901200e77',
  name: 'Admin User',
  email: 'admin@gmail.com',
  password: '$2b$10$rQZ9K8X2Y1L3M4N5O6P7Q8R9S0T1U2V3W4X5Y6Z7A8B9C0D1E2F3G4H5I6J',
  role: 'admin'
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if it's the test user
    if (email === 'admin@gmail.com') {
      // For testing, accept any password for admin@gmail.com
      const token = jwt.sign({ _id: testUser._id, role: testUser.role }, process.env.JWT_KEY || 'fallback_secret', {
        expiresIn: "10d",
      });

      res.status(200).json({
        success: true,
        token,
        user: { _id: testUser._id, name: testUser.name, role: testUser.role },
      });
    } else {
      res.status(404).json({ success: false, error: "User Not Found" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, error: "Internal Server Error" });
  }
};

export { login };