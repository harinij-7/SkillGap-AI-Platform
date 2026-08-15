import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { prisma } from '../config/prisma';
import { AiProxyService } from '../services/aiProxy.service';

export class JobController {
  /**
   * Post Job (Company Only)
   */
  static async createJob(req: AuthRequest, res: Response) {
    try {
      const companyId = req.user?.companyId;
      if (!companyId) {
        return res.status(403).json({ success: false, message: 'Company ID required' });
      }

      const {
        title, description, responsibilities, experience, education,
        salaryMin, salaryMax, currency, location, remoteType, employmentType,
        requiredSkills, preferredSkills, deadline
      } = req.body;

      if (!title || !description || !location) {
        return res.status(400).json({ success: false, message: 'Title, description, and location are required' });
      }

      // Automated AI skill extraction from job text if skills not provided explicitly
      let skillsToSave: { name: string; required: boolean }[] = [];

      if (requiredSkills && Array.isArray(requiredSkills)) {
        requiredSkills.forEach(s => skillsToSave.push({ name: s, required: true }));
      }
      if (preferredSkills && Array.isArray(preferredSkills)) {
        preferredSkills.forEach(s => skillsToSave.push({ name: s, required: false }));
      }

      if (skillsToSave.length === 0) {
        const commonSkills = ['Python', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'SQL', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'REST API', 'C++', 'Java', 'Dart', 'Flutter'];
        commonSkills.forEach(s => {
          if (description.toLowerCase().includes(s.toLowerCase())) {
            skillsToSave.push({ name: s, required: true });
          }
        });
      }

      if (skillsToSave.length === 0) {
        skillsToSave.push({ name: 'JavaScript', required: true }, { name: 'React', required: true });
      }

      const job = await prisma.job.create({
        data: {
          companyId,
          title,
          description,
          responsibilities: responsibilities || null,
          experience: experience || '0-2 years',
          education: education || 'Bachelor Degree',
          salaryMin: salaryMin ? parseInt(salaryMin) : null,
          salaryMax: salaryMax ? parseInt(salaryMax) : null,
          currency: currency || 'USD',
          location,
          remoteType: remoteType || 'HYBRID',
          employmentType: employmentType || 'FULL_TIME',
          deadline: deadline ? new Date(deadline) : null,
          status: 'ACTIVE',
          jobSkills: {
            create: skillsToSave.map(s => ({ skillName: s.name, isRequired: s.required }))
          }
        },
        include: { company: true, jobSkills: true }
      });

      return res.status(201).json({
        success: true,
        message: 'Job posted successfully ✓',
        job
      });
    } catch (error: any) {
      console.error('Create job error:', error);
      return res.status(500).json({ success: false, message: 'Failed to post job' });
    }
  }

  /**
   * List Jobs with Smart AI Ranking & Filters
   */
  static async getAllJobs(req: AuthRequest, res: Response) {
    try {
      const { search, location, remoteType, minSalary, sortBy } = req.query;

      const userId = req.user?.userId;
      let candidateSkills: string[] = [];
      let candidateResumeScore = 75;

      if (userId) {
        const candidate = await prisma.candidateProfile.findUnique({
          where: { userId },
          include: { skills: true, resumes: { orderBy: { createdAt: 'desc' }, take: 1 } }
        });
        if (candidate) {
          candidateSkills = candidate.skills.map(s => s.skillName);
          if (candidate.resumes.length > 0) {
            candidateResumeScore = candidate.resumes[0].overallScore;
          }
        }
      }

      const whereClause: any = { status: 'ACTIVE' };
      if (location) whereClause.location = { contains: String(location) };
      if (remoteType) whereClause.remoteType = String(remoteType);
      if (minSalary) whereClause.salaryMax = { gte: parseInt(String(minSalary)) };

      const jobs = await prisma.job.findMany({
        where: whereClause,
        include: { company: true, jobSkills: true }
      });

      const processedJobs = jobs.map(job => {
        const requiredSkills = job.jobSkills.map(js => js.skillName);
        const matchData = AiProxyService['fallbackMatchCandidateJob'](
          candidateSkills,
          requiredSkills,
          candidateResumeScore
        );

        return {
          id: job.id,
          title: job.title,
          description: job.description,
          responsibilities: job.responsibilities,
          experience: job.experience,
          education: job.education,
          salaryMin: job.salaryMin,
          salaryMax: job.salaryMax,
          currency: job.currency,
          location: job.location,
          remoteType: job.remoteType,
          employmentType: job.employmentType,
          deadline: job.deadline,
          createdAt: job.createdAt,
          company: job.company,
          jobSkills: job.jobSkills,
          matchScore: matchData.matchScore,
          matchedSkills: matchData.matchedSkills,
          missingSkills: matchData.missingSkills,
          explanation: matchData.explanation
        };
      });

      // Filter by search query if provided
      let result = processedJobs;
      if (search) {
        const q = String(search).toLowerCase();
        result = result.filter(j =>
          j.title.toLowerCase().includes(q) ||
          j.company.companyName.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q)
        );
      }

      // Sort by match score (highest first) or latest
      if (sortBy === 'latest') {
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      } else {
        result.sort((a, b) => b.matchScore - a.matchScore);
      }

      return res.json({ success: true, count: result.length, jobs: result });
    } catch (error: any) {
      console.error('Get jobs error:', error);
      return res.status(500).json({ success: false, message: 'Failed to fetch jobs' });
    }
  }

  /**
   * Get Single Job Details + Match Breakdown
   */
  static async getJobById(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;

      const job = await prisma.job.findUnique({
        where: { id },
        include: { company: true, jobSkills: true }
      });

      if (!job) {
        return res.status(404).json({ success: false, message: 'Job not found' });
      }

      let candidateSkills: string[] = [];
      let candidateResumeScore = 75;
      let isSaved = false;
      let hasApplied = false;

      if (userId) {
        const candidate = await prisma.candidateProfile.findUnique({
          where: { userId },
          include: {
            skills: true,
            resumes: { orderBy: { createdAt: 'desc' }, take: 1 },
            savedJobs: { where: { jobId: id } },
            applications: { where: { jobId: id } }
          }
        });

        if (candidate) {
          candidateSkills = candidate.skills.map(s => s.skillName);
          if (candidate.resumes.length > 0) candidateResumeScore = candidate.resumes[0].overallScore;
          isSaved = candidate.savedJobs.length > 0;
          hasApplied = candidate.applications.length > 0;
        }
      }

      const requiredSkills = job.jobSkills.map(js => js.skillName);
      const matchData = AiProxyService['fallbackMatchCandidateJob'](
        candidateSkills,
        requiredSkills,
        candidateResumeScore
      );

      return res.json({
        success: true,
        job: {
          ...job,
          matchScore: matchData.matchScore,
          matchedSkills: matchData.matchedSkills,
          missingSkills: matchData.missingSkills,
          explanation: matchData.explanation,
          isSaved,
          hasApplied
        }
      });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch job details' });
    }
  }

  /**
   * Save / Unsave Job
   */
  static async toggleSaveJob(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;

      const candidate = await prisma.candidateProfile.findUnique({ where: { userId } });
      if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

      const existing = await prisma.savedJob.findUnique({
        where: { candidateId_jobId: { candidateId: candidate.id, jobId: id } }
      });

      if (existing) {
        await prisma.savedJob.delete({ where: { id: existing.id } });
        return res.json({ success: true, isSaved: false, message: 'Job removed from saved' });
      }

      await prisma.savedJob.create({
        data: { candidateId: candidate.id, jobId: id }
      });

      return res.json({ success: true, isSaved: true, message: 'Job saved successfully' });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to toggle saved job' });
    }
  }
}
