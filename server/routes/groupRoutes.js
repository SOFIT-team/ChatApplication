import { Router } from 'express';
import { getGroups, updateGroup, addMembers, removeMember, leaveGroup, deleteGroup } from '../controllers/groupController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', authenticateToken, getGroups);
router.put('/:id', authenticateToken, updateGroup);
router.post('/:id/members', authenticateToken, addMembers);
router.delete('/:id/members/:userId', authenticateToken, removeMember);
router.put('/:id/leave', authenticateToken, leaveGroup);
router.delete('/:id', authenticateToken, deleteGroup);

export default router;
