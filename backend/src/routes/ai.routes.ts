import { Router } from 'express';
import { AiController } from '../controllers/ai.controller';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

router.post('/assistant', AiController.chatAssistant);
router.post('/cover-letter', AiController.generateCoverLetter);
router.get('/roadmap', AiController.getCareerRoadmap);
router.patch('/roadmap/task/:taskId', AiController.toggleRoadmapTask);

export default router;
