import { Router } from 'express';
import { list, create, update, remove } from '../controllers/grade.controller.js';
import { protect, allow } from '../middlewares/auth.middleware.js';

const router = Router();
router.use(protect);
router.get('/', allow('admin', 'teacher'), list);
router.post('/', allow('admin', 'teacher'), create);
router.put('/:id', allow('admin', 'teacher'), update);
router.delete('/:id', allow('admin'), remove);
export default router;