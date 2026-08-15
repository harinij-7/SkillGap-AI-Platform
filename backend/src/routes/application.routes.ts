import { Router } from 'express';
import { ApplicationController } from '../controllers/application.controller';
import { authenticateToken, requireCandidate, requireCompany } from '../middleware/auth';

const router = Router();

router.use(authenticateToken);

// Candidate submit & view applications
router.post('/', requireCandidate, ApplicationController.submitApplication);
router.get('/candidate', requireCandidate, ApplicationController.getCandidateApplications);

// Company view & manage applications
router.get('/company', requireCompany, ApplicationController.getCompanyApplicants);
router.patch('/:id/status', requireCompany, ApplicationController.updateApplicationStatus);
router.post('/:id/feedback', requireCompany, ApplicationController.submitRejectionFeedback);

export default router;
