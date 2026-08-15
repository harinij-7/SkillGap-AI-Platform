import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';
import { AiProxyService } from '../services/aiProxy.service';

export class ApplicationController {
  /**
   * Submit Job Application (Candidate)
   */
  static async submitApplication(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const { jobId, coverLetter } = req.body;

      const candidate = await prisma.candidateProfile.findUnique({
        where: { userId },
        include: { skills: true, resumes: { orderBy: { createdAt: 'desc' }, take: 1 } }
      });

      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const job = await prisma.job.findUnique({
        where: { id: jobId },
        include: { jobSkills: true, company: true }
      });

      if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

      const existingApp = await prisma.application.findFirst({
        where: { candidateId: candidate.id, jobId }
      });

      if (existingApp) {
        return res.status(400).json({ success: false, message: 'You have already applied for this job' });
      }

      const latestResume = candidate.resumes[0] || null;
      const candSkills = candidate.skills.map(s => s.skillName);
      const reqSkills = job.jobSkills.map(js => js.skillName);

      const matchData = AiProxyService['fallbackMatchCandidateJob'](
        candSkills,
        reqSkills,
        latestResume?.overallScore || candidate.overallScore || 75
      );

      const application = await prisma.application.create({
        data: {
          candidateId: candidate.id,
          jobId: job.id,
          resumeId: latestResume?.id || null,
          coverLetter: coverLetter || null,
          status: 'APPLIED',
          matchScore: matchData.matchScore
        },
        include: { job: { include: { company: true } } }
      });

      // Send notification to company
      await prisma.notification.create({
        data: {
          userId: job.company.userId,
          title: 'New Job Application',
          message: `${candidate.fullName} applied for ${job.title} (${matchData.matchScore}% Match)`,
          type: 'APPLICATION',
          linkUrl: '/company/applicants'
        }
      });

      return res.status(201).json({
        success: true,
        message: 'Application submitted successfully ✓',
        application
      });
    } catch (error: any) {
      console.error('Submit application error:', error);
      return res.status(500).json({ success: false, message: 'Failed to submit application' });
    }
  }

  /**
   * Get Candidate Applications
   */
  static async getCandidateApplications(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const candidate = await prisma.candidateProfile.findUnique({ where: { userId } });
      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const applications = await prisma.application.findMany({
        where: { candidateId: candidate.id },
        include: {
          job: { include: { company: true, jobSkills: true } },
          feedback: true,
          interviews: true
        },
        orderBy: { appliedAt: 'desc' }
      });

      return res.json({ success: true, count: applications.length, applications });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch candidate applications' });
    }
  }

  /**
   * Get Company Applicants Kanban View
   */
  static async getCompanyApplicants(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const company = await prisma.companyProfile.findUnique({ where: { userId } });
      if (!company) return res.status(404).json({ success: false, message: 'Company not found' });

      const applications = await prisma.application.findMany({
        where: { job: { companyId: company.id } },
        include: {
          candidate: {
            include: {
              skills: true,
              resumes: { orderBy: { createdAt: 'desc' }, take: 1 },
              user: true
            }
          },
          job: { include: { jobSkills: true } },
          feedback: true,
          interviews: true
        },
        orderBy: { appliedAt: 'desc' }
      });

      return res.json({ success: true, count: applications.length, applications });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch company applicants' });
    }
  }

  /**
   * Update Application Stage (Kanban Drag & Drop)
   */
  static async updateApplicationStatus(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body; // APPLIED | UNDER_REVIEW | SHORTLISTED | INTERVIEW | ACCEPTED | REJECTED

      const application = await prisma.application.update({
        where: { id },
        data: { status },
        include: { candidate: { include: { user: true } }, job: true }
      });

      // Send status update notification to candidate
      await prisma.notification.create({
        data: {
          userId: application.candidate.user.id,
          title: `Application Status Updated: ${status}`,
          message: `Your application for ${application.job.title} has been moved to state: ${status}.`,
          type: 'APPLICATION',
          linkUrl: '/candidate/applications'
        }
      });

      return res.json({ success: true, message: `Status updated to ${status}`, application });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to update application status' });
    }
  }

  /**
   * Recruiter Submit Rejection Feedback with AI Skill Improvement Plan
   */
  static async submitRejectionFeedback(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { reasonCategory, customNotes, missingSkills } = req.body;

      const application = await prisma.application.findUnique({
        where: { id },
        include: { candidate: { include: { user: true } }, job: { include: { jobSkills: true } } }
      });

      if (!application) return res.status(404).json({ success: false, message: 'Application not found' });

      // Update status to REJECTED
      await prisma.application.update({
        where: { id },
        data: { status: 'REJECTED' }
      });

      const missingSkillsList = Array.isArray(missingSkills) ? missingSkills : ['Docker', 'Advanced System Design'];

      // Generate AI skill improvement plan
      const roadmapData = await AiProxyService.generateRoadmap(
        application.job.title,
        missingSkillsList
      );

      const feedback = await prisma.rejectionFeedback.upsert({
        where: { applicationId: id },
        update: {
          reasonCategory,
          customNotes: customNotes || null,
          missingSkills: JSON.stringify(missingSkillsList),
          improvementPlan: JSON.stringify(roadmapData)
        },
        create: {
          applicationId: id,
          reasonCategory,
          customNotes: customNotes || null,
          missingSkills: JSON.stringify(missingSkillsList),
          improvementPlan: JSON.stringify(roadmapData)
        }
      });

      // Send feedback notification to candidate
      await prisma.notification.create({
        data: {
          userId: application.candidate.user.id,
          title: 'Feedback Received on Application',
          message: `Feedback received for ${application.job.title}. AI Skill Improvement Plan ready!`,
          type: 'APPLICATION',
          linkUrl: '/candidate/applications'
        }
      });

      return res.json({
        success: true,
        message: 'Feedback submitted and AI Skill Improvement Plan generated ✓',
        feedback
      });
    } catch (error: any) {
      console.error('Rejection feedback error:', error);
      return res.status(500).json({ success: false, message: 'Failed to submit rejection feedback' });
    }
  }
}
