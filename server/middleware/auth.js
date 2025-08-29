import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import e from 'express';


export const protect = async (req, res, next) => {
  const token = req.headers.authorization; 
  if (!token) {
    return res.json({ success: false, message: 'Not authorized' });
  }
  if (!process.env.JWT_SECRET) {
    return res.json({ success: false, message: 'JWT_SECRET is not defined' });
  }


  try {
    const userId = jwt.decode(token, process.env.JWT_SECRET);
    if (!userId) {
      return res.json({ success: false, message: 'User Not Authenticated' })
    }
    req.user = await User.findById(userId).select("-password")
    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });  
  }
}