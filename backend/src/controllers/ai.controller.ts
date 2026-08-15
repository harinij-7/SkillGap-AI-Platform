import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';
import { AiProxyService } from '../services/aiProxy.service';

export class AiController {
  /**
   * Career AI Assistant Chat
   */
  static async chatAssistant(req: AuthRequest, res: Response) {
    try {
      const { query } = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role || 'CANDIDATE';

      if (!query) {
        return res.status(400).json({ success: false, message: 'Query is required' });
      }

      let contextData: any = {};

      if (userRole === 'CANDIDATE' && userId) {
        const candidate = await prisma.candidateProfile.findUnique({
          where: { userId },
          include: { skills: true, resumes: { orderBy: { createdAt: 'desc' }, take: 1 } }
        });
        if (candidate) {
          contextData = {
            candidateName: candidate.fullName,
            targetRole: candidate.desiredRole || 'Software Engineer',
            resumeScore: candidate.resumes[0]?.overallScore || candidate.overallScore || 75,
            skills: candidate.skills.map(s => s.skillName)
          };
        }
      }

      const response = await AiProxyService.chatAssistant(query, userRole, contextData);

      return res.json({ success: true, reply: response.reply });
    } catch (error: any) {
      console.error('AI Chat error:', error);
      return res.status(500).json({ success: false, message: 'AI assistant error' });
    }
  }

  /**
   * AI Cover Letter Generator
   */
  static async generateCoverLetter(req: AuthRequest, res: Response) {
    try {
      const { jobId } = req.body;
      const userId = req.user?.userId;

      const candidate = await prisma.candidateProfile.findUnique({
        where: { userId },
        include: { skills: true, resumes: { orderBy: { createdAt: 'desc' }, take: 1 } }
      });

      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const job = await prisma.job.findUnique({
        where: { id: jobId },
        include: { company: true, jobSkills: true }
      });

      if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

      const candSkills = candidate.skills.map(s => s.skillName).slice(0, 5).join(', ');

      const coverLetterText = `Dear Hiring Manager at ${job.company.companyName},

I am writing to express my strong enthusiasm for the ${job.title} position located in ${job.location}. With hands-on proficiency in ${candSkills || 'modern full-stack development'}, coupled with my practical project experience and passion for problem-solving, I am confident in my ability to add immediate value to your engineering team.

My technical background aligns cleanly with your team's core stack. Furthermore, my AI Resume Readiness score of ${candidate.resumes[0]?.overallScore || 80}/100 highlights my dedication to software quality, clean code, and continuous learning.

Thank you for your time and consideration. I welcome the opportunity to discuss how my skill set aligns with the vision at ${job.company.companyName}.

Sincerely,
${candidate.fullName}
Email: ${req.user?.email}
Phone: ${candidate.phone || 'N/A'}`;

      return res.json({ success: true, coverLetter: coverLetterText });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to generate cover letter' });
    }
  }

  /**
   * Generate 30-Day Personalized Career Roadmap
   */
  static async getCareerRoadmap(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?.userId;
      const candidate = await prisma.candidateProfile.findUnique({
        where: { userId },
        include: { skills: true, roadmaps: { include: { tasks: true }, orderBy: { createdAt: 'desc' }, take: 1 } }
      });

      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate profile not found' });

      const targetRole = req.query.targetRole as string || candidate.desiredRole || 'Full Stack Engineer';

      if (candidate.roadmaps.length > 0 && candidate.roadmaps[0].targetRole === targetRole) {
        return res.json({ success: true, roadmap: candidate.roadmaps[0] });
      }

      // Generate new roadmap via AI service
      const candSkills = candidate.skills.map(s => s.skillName);
      const missingSkills = ['Docker', 'REST API Security', 'System Design', 'Cloud Deployment'];

      const aiRoadmap = await AiProxyService.generateRoadmap(targetRole, missingSkills);

      const createdRoadmap = await prisma.careerRoadmap.create({
        data: {
          candidateId: candidate.id,
          targetRole,
          overallProgress: 0,
          tasks: {
            create: aiRoadmap.weeks.map((w: any) => ({
              weekNumber: w.weekNumber,
              title: w.title,
              description: w.description,
              skillName: w.skillName,
              isCompleted: false,
              resources: JSON.stringify(w.resources)
            }))
          }
        },
        include: { tasks: true }
      });

      return res.status(201).json({ success: true, roadmap: createdRoadmap });
    } catch (error: any) {
      console.error('Roadmap error:', error);
      return res.status(500).json({ success: false, message: 'Failed to generate roadmap' });
    }
  }

  /**
   * Toggle Roadmap Task Completion
   */
  static async toggleRoadmapTask(req: AuthRequest, res: Response) {
    try {
      const { taskId } = req.params;
      const { isCompleted } = req.body;

      const task = await prisma.roadmapTask.update({
        where: { id: taskId },
        data: { isCompleted: Boolean(isCompleted) },
        include: { roadmap: { include: { tasks: true } } }
      });

      const totalTasks = task.roadmap.tasks.length;
      const completedTasks = task.roadmap.tasks.filter(t => t.isCompleted).length;
      const progress = Math.round((completedTasks / totalTasks) * 100);

      await prisma.careerRoadmap.update({
        where: { id: task.roadmapId },
        data: { overallProgress: progress }
      });

      return res.json({ success: true, task, overallProgress: progress });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to update task status' });
    }
  }
}
