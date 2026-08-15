import { Router } from 'express';
import { JobController } from '../controllers/job.controller';
import { authenticateToken, requireCompany } from '../middleware/auth';

const router = Router();

// Public / Candidate view jobs
router.get('/', JobController.getAllJobs);
router.get('/:id', JobController.getJobById);

// Candidate save job
router.post('/:id/save', authenticateToken, JobController.toggleSaveJob);

// Company manage jobs
router.post('/', authenticateToken, requireCompany, JobController.createJob);

export default router;
