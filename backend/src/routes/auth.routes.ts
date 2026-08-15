import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/register/candidate', AuthController.registerCandidate);
router.post('/register/company', AuthController.registerCompany);
router.post('/login', AuthController.login);
router.get('/me', authenticateToken, AuthController.me);

export default router;
