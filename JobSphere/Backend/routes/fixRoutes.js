// Temporary utility to fix user passwords
// DELETE THIS FILE after fixing your users

import express from 'express';
import User from '../models/User.js';
import asyncHandler from 'express-async-handler';

const router = express.Router();

// DANGER: Remove this route in production!
router.post('/fix-password', asyncHandler(async (req, res) => {
  const { email, newPassword } = req.body;
  
  const user = await User.findOne({ email });
  
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  
  // Update password - this will trigger the pre-save hook to hash it
  user.password = newPassword;
  await user.save();
  
  res.json({ message: 'Password updated successfully. You can now login.' });
}));

export default router;
