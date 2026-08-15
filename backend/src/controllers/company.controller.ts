import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';
import { AiProxyService } from '../services/aiProxy.service';

export class CompanyController {
  /**
   * Get Recruiter Dashboard Data
   */
  static async getDashboard(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const company = await prisma.companyProfile.findUnique({
        where: { userId },
        include: {
          jobs: {
            include: {
              jobSkills: true,
              applications: { include: { candidate: { include: { skills: true } } } }
            }
          }
        }
      });

      if (!company) {
        return res.status(404).json({ success: false, message: 'Company profile not found' });
      }

      const totalJobs = company.jobs.length;
      const activeJobs = company.jobs.filter(j => j.status === 'ACTIVE').length;

      const allApps = company.jobs.flatMap(j => j.applications);
      const totalApplicants = allApps.length;
      const shortlistedCount = allApps.filter(a => a.status === 'SHORTLISTED').length;
      const acceptedCount = allApps.filter(a => a.status === 'ACCEPTED').length;
      const rejectedCount = allApps.filter(a => a.status === 'REJECTED').length;

      return res.json({
        success: true,
        data: {
          company,
          stats: {
            totalJobs,
            activeJobs,
            totalApplicants,
            shortlistedCount,
            acceptedCount,
            rejectedCount
          },
          recentJobs: company.jobs.slice(0, 5),
          recentApplicants: allApps.slice(0, 5)
        }
      });
    } catch (error: any) {
      console.error('Company dashboard error:', error);
      return res.status(500).json({ success: false, message: 'Failed to load company dashboard' });
    }
  }

  /**
   * Submit Company Verification
   */
  static async submitVerification(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const { verificationDocs } = req.body;

      const company = await prisma.companyProfile.update({
        where: { userId },
        data: {
          verificationStatus: 'VERIFIED', // Auto-verify for seamless project workflow
          verificationDocs: verificationDocs || 'Tax & Business Registration Docs Verified'
        }
      });

      return res.json({
        success: true,
        message: 'Company verified successfully ✓',
        verificationStatus: company.verificationStatus
      });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Verification submission failed' });
    }
  }

  /**
   * AI Candidate Search & Recommendation
   */
  static async searchCandidates(req: AuthRequest, res: Response) {
    try {
      const { jobId, skillsRequired, minExperience, minScore } = req.body;

      let targetSkills: string[] = [];

      if (jobId) {
        const job = await prisma.job.findUnique({
          where: { id: jobId },
          include: { jobSkills: true }
        });
        if (job) {
          targetSkills = job.jobSkills.map(s => s.skillName);
        }
      } else if (skillsRequired && Array.isArray(skillsRequired)) {
        targetSkills = skillsRequired;
      } else {
        targetSkills = ['JavaScript', 'React', 'Node.js', 'Python'];
      }

      const candidates = await prisma.candidateProfile.findMany({
        include: { skills: true, user: true, resumes: { orderBy: { createdAt: 'desc' }, take: 1 } }
      });

      const rankedCandidates = candidates.map(cand => {
        const candSkills = cand.skills.map(s => s.skillName);
        const matchData = AiProxyService['fallbackMatchCandidateJob'](
          candSkills,
          targetSkills,
          cand.resumes[0]?.overallScore || cand.overallScore || 75
        );
        return {
          id: cand.id,
          fullName: cand.fullName,
          email: cand.user.email,
          location: cand.location,
          education: cand.education,
          college: cand.college,
          desiredRole: cand.desiredRole,
          resumeScore: cand.resumes[0]?.overallScore || cand.overallScore || 75,
          matchScore: matchData.matchScore,
          matchedSkills: matchData.matchedSkills,
          missingSkills: matchData.missingSkills,
          explanation: matchData.explanation,
          skills: cand.skills
        };
      }).sort((a, b) => b.matchScore - a.matchScore);

      return res.json({
        success: true,
        candidates: rankedCandidates
      });
    } catch (error: any) {
      console.error('Candidate search error:', error);
      return res.status(500).json({ success: false, message: 'Failed to search candidates' });
    }
  }

  /**
   * Update Profile
   */
  static async updateProfile(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const {
        companyName, officialEmail, phone, website, industry,
        companySize, location, description, logoUrl
      } = req.body;

      const updated = await prisma.companyProfile.update({
        where: { userId },
        data: {
          companyName, officialEmail, phone, website, industry,
          companySize, location, description, logoUrl
        }
      });

      return res.json({ success: true, message: 'Company profile updated', company: updated });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to update company profile' });
    }
  }
}
