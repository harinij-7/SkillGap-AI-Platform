import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'skillgap_ai_jwt_secret_key_2026_super_secure';

export class AuthController {
  /**
   * Register Candidate
   */
  static async registerCandidate(req: Request, res: Response) {
    try {
      const {
        email,
        password,
        fullName,
        phone,
        location,
        education,
        college,
        graduationYear,
        linkedinUrl,
        githubUrl,
        portfolioUrl
      } = req.body;

      if (!email || !password || !fullName) {
        return res.status(400).json({ success: false, message: 'Email, password, and full name are required' });
      }

      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'An account with this email already exists' });
      }

      const passwordHash = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: 'CANDIDATE',
          candidate: {
            create: {
              fullName,
              phone: phone || null,
              location: location || null,
              education: education || null,
              college: college || null,
              graduationYear: graduationYear ? parseInt(graduationYear) : null,
              linkedinUrl: linkedinUrl || null,
              githubUrl: githubUrl || null,
              portfolioUrl: portfolioUrl || null,
            }
          }
        },
        include: { candidate: true }
      });

      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role, candidateId: user.candidate?.id },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        success: true,
        message: 'Candidate registered successfully',
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          candidate: user.candidate
        }
      });
    } catch (error: any) {
      console.error('Candidate registration error:', error);
      return res.status(500).json({ success: false, message: error.message || 'Registration failed' });
    }
  }

  /**
   * Register Company
   */
  static async registerCompany(req: Request, res: Response) {
    try {
      const {
        email,
        password,
        companyName,
        officialEmail,
        phone,
        website,
        industry,
        companySize,
        location,
        description
      } = req.body;

      if (!email || !password || !companyName) {
        return res.status(400).json({ success: false, message: 'Email, password, and company name are required' });
      }

      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'An account with this email already exists' });
      }

      const passwordHash = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: 'COMPANY',
          company: {
            create: {
              companyName,
              officialEmail: officialEmail || email,
              phone: phone || null,
              website: website || null,
              industry: industry || null,
              companySize: companySize || null,
              location: location || null,
              description: description || null,
              verificationStatus: 'UNDER_REVIEW'
            }
          }
        },
        include: { company: true }
      });

      const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role, companyId: user.company?.id },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        success: true,
        message: 'Company registered successfully',
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          company: user.company
        }
      });
    } catch (error: any) {
      console.error('Company registration error:', error);
      return res.status(500).json({ success: false, message: error.message || 'Company registration failed' });
    }
  }

  /**
   * Unified Login
   */
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
      }

      const user = await prisma.user.findUnique({
        where: { email },
        include: { candidate: true, company: true }
      });

      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      const tokenPayload: any = {
        userId: user.id,
        email: user.email,
        role: user.role
      };
      if (user.candidate) tokenPayload.candidateId = user.candidate.id;
      if (user.company) tokenPayload.companyId = user.company.id;

      const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '7d' });

      return res.json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          candidate: user.candidate,
          company: user.company
        }
      });
    } catch (error: any) {
      console.error('Login error:', error);
      return res.status(500).json({ success: false, message: 'Login failed' });
    }
  }

  /**
   * Get Current User Profile
   */
  static async me(req: any, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
      }

      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { candidate: true, company: true }
      });

      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      return res.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          candidate: user.candidate,
          company: user.company
        }
      });
    } catch (error: any) {
      return res.status(500).json({ success: false, message: 'Failed to fetch profile' });
    }
  }
}
