import { Router } from 'express';
import { getChats, createChat, getChatById } from '../controllers/chatController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', authenticateToken, getChats);
router.post('/', authenticateToken, createChat);
router.get('/:chatId', authenticateToken, getChatById);

export default router;
