import { Router } from 'express';
import { CompanyController } from '../controllers/company.controller';
import { authenticateToken, requireCompany } from '../middleware/auth';

const router = Router();

router.use(authenticateToken, requireCompany);

router.get('/dashboard', CompanyController.getDashboard);
router.put('/profile', CompanyController.updateProfile);
router.post('/verify', CompanyController.submitVerification);
router.post('/candidates/search', CompanyController.searchCandidates);

export default router;
