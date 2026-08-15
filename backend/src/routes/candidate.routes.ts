import { Router } from 'express';
import multer from 'multer';
import { CandidateController } from '../controllers/candidate.controller';
import { authenticateToken, requireCandidate } from '../middleware/auth';

const upload = multer({ limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB limit
const router = Router();

router.use(authenticateToken, requireCandidate);

router.get('/dashboard', CandidateController.getDashboard);
router.put('/profile', CandidateController.updateProfile);
router.post('/skills', CandidateController.addSkill);
router.delete('/skills/:id', CandidateController.removeSkill);
router.post('/resume/upload', upload.single('resume'), CandidateController.uploadResume);
router.get('/skill-gap', CandidateController.getSkillGapAnalysis);

export default router;
