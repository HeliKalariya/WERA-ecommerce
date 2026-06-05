import express from 'express';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET: Get User Profile
router.get('/', verifyToken, getProfile);

// PUT: Update User Profile
router.put('/', verifyToken, updateProfile);

export default router;
