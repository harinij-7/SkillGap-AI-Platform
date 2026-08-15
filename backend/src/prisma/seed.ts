import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding SkillGap AI Database...');

  // Create Candidate User
  const candidatePass = await bcrypt.hash('candidate123', 10);
  const candUser = await prisma.user.upsert({
    where: { email: 'candidate@skillgap.ai' },
    update: {},
    create: {
      email: 'candidate@skillgap.ai',
      passwordHash: candidatePass,
      role: 'CANDIDATE',
      candidate: {
        create: {
          fullName: 'Alex Johnson',
          phone: '+1 (555) 234-5678',
          location: 'San Francisco, CA',
          education: 'B.S. in Computer Science',
          college: 'Stanford University',
          graduationYear: 2024,
          desiredRole: 'Full Stack Engineer',
          overallScore: 88,
          bio: 'Passionate Full Stack & AI Software Engineer looking for scalable product challenges.'
        }
      }
    },
    include: { candidate: true }
  });

  if (candUser.candidate) {
    const candId = candUser.candidate.id;

    // Seed Skills
    const skillsList = [
      { skillName: 'React', category: 'WEB', proficiency: 'ADVANCED', source: 'BOTH' },
      { skillName: 'Node.js', category: 'WEB', proficiency: 'ADVANCED', source: 'BOTH' },
      { skillName: 'TypeScript', category: 'PROGRAMMING', proficiency: 'ADVANCED', source: 'RESUME' },
      { skillName: 'Python', category: 'PROGRAMMING', proficiency: 'INTERMEDIATE', source: 'RESUME' },
      { skillName: 'SQL', category: 'DATABASE', proficiency: 'INTERMEDIATE', source: 'MANUAL' },
      { skillName: 'Git', category: 'TOOLS', proficiency: 'ADVANCED', source: 'MANUAL' }
    ];

    for (const sk of skillsList) {
      await prisma.candidateSkill.create({
        data: {
          candidateId: candId,
          ...sk
        }
      });
    }

    // Seed Initial Resume
    const resume = await prisma.resume.create({
      data: {
        candidateId: candId,
        fileName: 'Alex_Johnson_Resume_2026.pdf',
        fileUrl: '/uploads/Alex_Johnson_Resume_2026.pdf',
        fileType: 'application/pdf',
        rawText: 'Alex Johnson - Software Engineer - React, Node.js, TypeScript, Python, SQL',
        overallScore: 88,
        skillsScore: 23,
        expScore: 18,
        projScore: 18,
        eduScore: 15,
        formatScore: 8,
        atsScore: 6,
        strengths: JSON.stringify(['Strong TypeScript & React proficiency', 'Clean resume layout', 'Relevant degree']),
        weaknesses: JSON.stringify(['Limited Docker/Kubernetes exposure', 'Need more cloud deployment metrics']),
        recommendations: JSON.stringify(['Add Docker certification', 'Include live production app URLs'])
      }
    });
  }

  // Create Company User 1
  const companyPass = await bcrypt.hash('company123', 10);
  const compUser = await prisma.user.upsert({
    where: { email: 'recruiter@techpulse.ai' },
    update: {},
    create: {
      email: 'recruiter@techpulse.ai',
      passwordHash: companyPass,
      role: 'COMPANY',
      company: {
        create: {
          companyName: 'TechPulse AI Solutions',
          officialEmail: 'recruiter@techpulse.ai',
          phone: '+1 (555) 890-1234',
          website: 'https://techpulse.ai',
          industry: 'Artificial Intelligence & Software',
          companySize: '50-200 employees',
          location: 'San Francisco, CA',
          description: 'Building next-generation intelligent enterprise automation platforms.',
          verificationStatus: 'VERIFIED'
        }
      }
    },
    include: { company: true }
  });

  // Create Jobs for TechPulse AI
  if (compUser.company) {
    const compId = compUser.company.id;

    const job1 = await prisma.job.create({
      data: {
        companyId: compId,
        title: 'Senior Full Stack Engineer (AI Platform)',
        description: 'We are seeking an experienced Full Stack Engineer to lead front-to-back AI application development using React, Node.js, TypeScript, and Python.',
        responsibilities: 'Architect high-throughput REST APIs, build dynamic frontend components, integrate FastAPI AI microservices, optimize PostgreSQL performance.',
        experience: '2-4 years',
        education: 'B.Tech / B.E. / M.S. in Computer Science',
        salaryMin: 120000,
        salaryMax: 160000,
        currency: 'USD',
        location: 'San Francisco, CA',
        remoteType: 'HYBRID',
        employmentType: 'FULL_TIME',
        status: 'ACTIVE',
        jobSkills: {
          create: [
            { skillName: 'React', isRequired: true },
            { skillName: 'Node.js', isRequired: true },
            { skillName: 'TypeScript', isRequired: true },
            { skillName: 'Python', isRequired: true },
            { skillName: 'SQL', isRequired: true },
            { skillName: 'Docker', isRequired: false }
          ]
        }
      }
    });

    const job2 = await prisma.job.create({
      data: {
        companyId: compId,
        title: 'AI / ML Solutions Developer',
        description: 'Join our core AI research group building predictive NLP and recommendation models in Python, PyTorch, and FastAPI.',
        responsibilities: 'Train transformer models, deploy scalable FastAPI endpoints, monitor model accuracy, optimize inference latency.',
        experience: '1-3 years',
        education: 'B.S. / M.S. in Data Science or CS',
        salaryMin: 110000,
        salaryMax: 145000,
        currency: 'USD',
        location: 'Remote',
        remoteType: 'REMOTE',
        employmentType: 'FULL_TIME',
        status: 'ACTIVE',
        jobSkills: {
          create: [
            { skillName: 'Python', isRequired: true },
            { skillName: 'Machine Learning', isRequired: true },
            { skillName: 'TensorFlow', isRequired: true },
            { skillName: 'REST API', isRequired: true },
            { skillName: 'Git', isRequired: true }
          ]
        }
      }
    });

    // Create seed application if candidate exists
    if (candUser.candidate) {
      await prisma.application.create({
        data: {
          candidateId: candUser.candidate.id,
          jobId: job1.id,
          status: 'SHORTLISTED',
          matchScore: 92,
          coverLetter: 'I am excited to apply for Senior Full Stack Engineer at TechPulse AI. My background in React and Node.js makes me an ideal fit.'
        }
      });
    }
  }

  console.log('✅ Seed complete!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
