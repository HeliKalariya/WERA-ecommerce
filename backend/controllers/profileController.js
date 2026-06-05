import userModel from '../models/userModel.js';
import { validationResult } from 'express-validator';

// ✅ Get User Profile
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    // Retrieve the user profile from your database (MongoDB)
    const user = await userModel.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Return the user profile with the address as an object
    res.status(200).json({
      success: true,
      profile: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address, // Send the address as an object (no need to convert to string)
      },
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// ✅ Update User Profile (including address update)
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;

    // 🔹 Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const userId = req.user.id;

    // 🔹 Find the user and update the profile data
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User doesn't exist" });
    }

    // Update user fields
    user.name = name || user.name;
    user.email = email || user.email;
    user.phone = phone || user.phone;

    // If the address is already an object, store it properly
    if (address && typeof address === 'object') {
      user.address = address; // Store the address as an object
    } else {
      // If address is not provided as an object, handle it as needed (maybe log error or skip)
      console.warn('Address should be provided as an object');
    }

    await user.save(); // Save updated profile

    // Return updated profile, including the address
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address, // Return the updated address
      },
    });
  } catch (error) {
    console.error("❌ Update Profile Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export { getProfile, updateProfile };
