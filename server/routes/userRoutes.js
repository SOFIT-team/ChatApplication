import { Router } from 'express';
import { getAllUsers, getUserById, updateProfile, changePassword, getAdminUsers } from '../controllers/userController.js';
import { authenticateToken, isAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', authenticateToken, getAllUsers);
router.get('/admin', authenticateToken, isAdmin, getAdminUsers);
router.get('/:id', authenticateToken, getUserById);
router.put('/profile', authenticateToken, updateProfile);
router.put('/password', authenticateToken, changePassword);

export default router;
