import { Router } from 'express';
import { getMessages, sendMessage, deleteMessage } from '../controllers/messageController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/:chatId', authenticateToken, getMessages);
router.post('/', authenticateToken, sendMessage);
router.delete('/:id', authenticateToken, deleteMessage);

export default router;
