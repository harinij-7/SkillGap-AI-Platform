import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
    candidateId?: string;
    companyId?: string;
  };
}

const JWT_SECRET = process.env.JWT_SECRET || 'skillgap_ai_jwt_secret_key_2026_super_secure';

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Authentication token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
      role: string;
      candidateId?: string;
      companyId?: string;
    };
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token' });
  }
};

export const requireCandidate = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'CANDIDATE') {
    return res.status(403).json({ success: false, message: 'Access denied: Candidate role required' });
  }
  next();
};

export const requireCompany = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'COMPANY') {
    return res.status(403).json({ success: false, message: 'Access denied: Company role required' });
  }
  next();
};
