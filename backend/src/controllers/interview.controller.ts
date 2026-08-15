import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';

export class InterviewController {
  /**
   * Schedule Interview (Company)
   */
  static async scheduleInterview(req: AuthRequest, res: Response) {
    try {
      const companyId = req.user?.companyId;
      const { applicationId, scheduledAt, interviewType, meetingLink, notes } = req.body;

      if (!applicationId || !scheduledAt) {
        return res.status(400).json({ success: false, message: 'Application ID and scheduled date/time required' });
      }

      const application = await prisma.application.findUnique({
        where: { id: applicationId },
        include: { candidate: { include: { user: true } }, job: { include: { company: true } } }
      });

      if (!application) return res.status(404).json({ success: false, message: 'Application not found' });

      // Move application status to INTERVIEW
      await prisma.application.update({
        where: { id: applicationId },
        data: { status: 'INTERVIEW' }
      });

      const interview = await prisma.interview.create({
        data: {
          applicationId,
          candidateId: application.candidateId,
          companyId: application.job.companyId,
          scheduledAt: new Date(scheduledAt),
          interviewType: interviewType || 'TECHNICAL',
          meetingLink: meetingLink || 'https://meet.google.com/skillgap-interview-demo',
          notes: notes || null,
          status: 'SCHEDULED'
        }
      });

      // Send notification to candidate
      await prisma.notification.create({
        data: {
          userId: application.candidate.user.id,
          title: '🎉 Interview Invitation!',
          message: `${application.job.company.companyName} scheduled an interview for ${application.job.title} on ${new Date(scheduledAt).toLocaleString()}.`,
          type: 'INTERVIEW',
          linkUrl: '/candidate/applications'
        }
      });

      return res.status(201).json({
        success: true,
        message: 'Interview scheduled successfully and invitation sent ✓',
        interview
      });
    } catch (error: any) {
      console.error('Schedule interview error:', error);
      return res.status(500).json({ success: false, message: 'Failed to schedule interview' });
    }
  }

  /**
   * Get Candidate Interviews
   */
  static async getCandidateInterviews(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const candidate = await prisma.candidateProfile.findUnique({ where: { userId } });
      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const interviews = await prisma.interview.findMany({
        where: { candidateId: candidate.id },
        include: { company: true, application: { include: { job: true } } },
        orderBy: { scheduledAt: 'asc' }
      });

      return res.json({ success: true, interviews });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch interviews' });
    }
  }

  /**
   * Get Company Interviews
   */
  static async getCompanyInterviews(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const company = await prisma.companyProfile.findUnique({ where: { userId } });
      if (!company) return res.status(404).json({ success: false, message: 'Company not found' });

      const interviews = await prisma.interview.findMany({
        where: { companyId: company.id },
        include: { candidate: true, application: { include: { job: true } } },
        orderBy: { scheduledAt: 'asc' }
      });

      return res.json({ success: true, interviews });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch company interviews' });
    }
  }
}
