import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';
import { AiProxyService } from '../services/aiProxy.service';

export class CandidateController {
  /**
   * Get Candidate Dashboard Data
   */
  static async getDashboard(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const candidate = await prisma.candidateProfile.findUnique({
        where: { userId },
        include: {
          skills: true,
          resumes: { orderBy: { createdAt: 'desc' }, take: 1 },
          applications: { include: { job: { include: { company: true } } } },
          savedJobs: { include: { job: { include: { company: true } } } }
        }
      });

      if (!candidate) {
        return res.status(404).json({ success: false, message: 'Candidate profile not found' });
      }

      const activeResumes = candidate.resumes;
      const latestResume = activeResumes.length > 0 ? activeResumes[0] : null;

      // Fetch recommended jobs
      const jobs = await prisma.job.findMany({
        where: { status: 'ACTIVE' },
        include: { company: true, jobSkills: true },
        take: 10
      });

      const candSkills = candidate.skills.map(s => s.skillName);
      const recommendedJobs = jobs.map(job => {
        const requiredSkills = job.jobSkills.map(js => js.skillName);
        const matchData = AiProxyService['fallbackMatchCandidateJob'](candSkills, requiredSkills, latestResume?.overallScore || 75);
        return {
          ...job,
          matchScore: matchData.matchScore,
          matchedSkills: matchData.matchedSkills,
          missingSkills: matchData.missingSkills,
          explanation: matchData.explanation
        };
      }).sort((a, b) => b.matchScore - a.matchScore);

      return res.json({
        success: true,
        data: {
          candidate,
          resumeScore: latestResume?.overallScore || 75,
          skillsCount: candidate.skills.length,
          applicationsCount: candidate.applications.length,
          savedJobsCount: candidate.savedJobs.length,
          latestResume,
          topRecommendations: recommendedJobs.slice(0, 5),
          applications: candidate.applications.slice(0, 5)
        }
      });
    } catch (error: any) {
      console.error('Dashboard error:', error);
      return res.status(500).json({ success: false, message: 'Failed to load dashboard' });
    }
  }

  /**
   * Update Profile
   */
  static async updateProfile(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const {
        fullName, phone, location, education, college,
        graduationYear, linkedinUrl, githubUrl, portfolioUrl, bio, desiredRole
      } = req.body;

      const updated = await prisma.candidateProfile.update({
        where: { userId },
        data: {
          fullName, phone, location, education, college,
          graduationYear: graduationYear ? parseInt(graduationYear) : undefined,
          linkedinUrl, githubUrl, portfolioUrl, bio, desiredRole
        }
      });

      return res.json({ success: true, message: 'Profile updated successfully', candidate: updated });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to update profile' });
    }
  }

  /**
   * Add or Update Skill
   */
  static async addSkill(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const { skillName, category, proficiency } = req.body;

      if (!skillName) {
        return res.status(400).json({ success: false, message: 'Skill name is required' });
      }

      const candidate = await prisma.candidateProfile.findUnique({ where: { userId } });
      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      // Check existing
      const existing = await prisma.candidateSkill.findFirst({
        where: { candidateId: candidate.id, skillName }
      });

      if (existing) {
        const updated = await prisma.candidateSkill.update({
          where: { id: existing.id },
          data: { proficiency: proficiency || 'INTERMEDIATE', category: category || 'PROGRAMMING' }
        });
        return res.json({ success: true, message: 'Skill updated', skill: updated });
      }

      const created = await prisma.candidateSkill.create({
        data: {
          candidateId: candidate.id,
          skillName,
          category: category || 'PROGRAMMING',
          proficiency: proficiency || 'INTERMEDIATE',
          source: 'MANUAL'
        }
      });

      return res.status(201).json({ success: true, message: 'Skill added', skill: created });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to add skill' });
    }
  }

  /**
   * Delete Skill
   */
  static async removeSkill(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      await prisma.candidateSkill.delete({ where: { id } });
      return res.json({ success: true, message: 'Skill removed' });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to remove skill' });
    }
  }

  /**
   * Upload & Parse Resume
   */
  static async uploadResume(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const candidate = await prisma.candidateProfile.findUnique({ where: { userId } });
      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const file = req.file;
      const rawBodyText = req.body.rawText;

      let fileContent: Buffer;
      let fileName = 'resume.txt';
      let fileType = 'text/plain';

      if (file) {
        fileContent = file.buffer;
        fileName = file.originalname;
        fileType = file.mimetype;
      } else if (rawBodyText) {
        fileContent = Buffer.from(rawBodyText, 'utf-8');
        fileName = 'pasted_resume.txt';
      } else {
        return res.status(400).json({ success: false, message: 'Please attach a resume file or paste resume text' });
      }

      // Call AI Proxy Service
      const parsedResult = await AiProxyService.parseResume(fileContent, fileName, fileType);
      const parsedData = parsedResult.data;

      // Save to database
      const resumeRecord = await prisma.resume.create({
        data: {
          candidateId: candidate.id,
          fileName,
          fileUrl: `/uploads/${fileName}`,
          fileType,
          rawText: parsedData.rawText,
          parsedData: JSON.stringify(parsedData.extractedSkills),
          overallScore: parsedData.overallScore,
          skillsScore: parsedData.breakdown.skillsScore,
          expScore: parsedData.breakdown.expScore,
          projScore: parsedData.breakdown.projScore,
          eduScore: parsedData.breakdown.eduScore,
          formatScore: parsedData.breakdown.formatScore,
          atsScore: parsedData.breakdown.atsScore,
          strengths: JSON.stringify(parsedData.strengths),
          weaknesses: JSON.stringify(parsedData.weaknesses),
          recommendations: JSON.stringify(parsedData.recommendations)
        }
      });

      // Update candidate overall score
      await prisma.candidateProfile.update({
        where: { id: candidate.id },
        data: { overallScore: parsedData.overallScore }
      });

      // Sync extracted skills into candidate skills
      for (const skill of parsedData.extractedSkills) {
        const existing = await prisma.candidateSkill.findFirst({
          where: { candidateId: candidate.id, skillName: skill }
        });
        if (!existing) {
          await prisma.candidateSkill.create({
            data: {
              candidateId: candidate.id,
              skillName: skill,
              category: 'PROGRAMMING',
              proficiency: 'INTERMEDIATE',
              source: 'RESUME'
            }
          });
        }
      }

      return res.status(201).json({
        success: true,
        message: 'Resume successfully analyzed ✓',
        resume: {
          ...resumeRecord,
          extractedSkills: parsedData.extractedSkills,
          strengths: parsedData.strengths,
          weaknesses: parsedData.weaknesses,
          recommendations: parsedData.recommendations
        }
      });
    } catch (error: any) {
      console.error('Resume upload error:', error);
      return res.status(500).json({ success: false, message: 'Failed to process resume' });
    }
  }

  /**
   * Get Skill Gap Analysis
   */
  static async getSkillGapAnalysis(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const candidate = await prisma.candidateProfile.findUnique({
        where: { userId },
        include: { skills: true }
      });

      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const targetRole = req.query.targetRole as string || candidate.desiredRole || 'Full Stack Engineer';

      const userSkills = candidate.skills.map(s => s.skillName);

      // Define standard industry target requirements
      const industryRequirements: Record<string, string[]> = {
        'Software Engineer': ['Python', 'JavaScript', 'SQL', 'Git', 'Data Structures', 'REST API', 'Docker'],
        'Full Stack Engineer': ['React', 'Node.js', 'TypeScript', 'SQL', 'PostgreSQL', 'Git', 'Docker', 'REST API'],
        'Frontend Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Git'],
        'Backend Engineer': ['Node.js', 'Express', 'Python', 'SQL', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'],
        'AI / ML Engineer': ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'SQL', 'NLP', 'Data Science']
      };

      const requiredSkills = industryRequirements[targetRole] || industryRequirements['Software Engineer'];

      const candLower = userSkills.map(s => s.toLowerCase());
      const strongSkills = candidate.skills.filter(s => s.proficiency === 'ADVANCED').map(s => s.skillName);
      const intermediateSkills = candidate.skills.filter(s => s.proficiency === 'INTERMEDIATE').map(s => s.skillName);
      const beginnerSkills = candidate.skills.filter(s => s.proficiency === 'BEGINNER').map(s => s.skillName);

      const missingSkills = requiredSkills.filter(reqSkill => !candLower.includes(reqSkill.toLowerCase()));

      const gapScore = Math.max(20, Math.round(((requiredSkills.length - missingSkills.length) / requiredSkills.length) * 100));

      return res.json({
        success: true,
        data: {
          targetRole,
          gapScore,
          strongSkills,
          intermediateSkills,
          beginnerSkills,
          missingSkills,
          requiredSkills,
          recommendations: missingSkills.map(s => `Master ${s} to increase target role suitability by +${Math.round(100 / requiredSkills.length)}%.`)
        }
      });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to run skill gap analysis' });
    }
  }
}
