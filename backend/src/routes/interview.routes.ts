import { Router } from 'express';
import { InterviewController } from '../controllers/interview.controller';
import { authenticateToken, requireCandidate, requireCompany } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

router.post('/', requireCompany, InterviewController.scheduleInterview);
router.get('/company', requireCompany, InterviewController.getCompanyInterviews);
router.get('/candidate', requireCandidate, InterviewController.getCandidateInterviews);

export default router;
