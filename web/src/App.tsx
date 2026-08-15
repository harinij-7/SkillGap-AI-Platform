import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { RoleSelectionPage } from './pages/public/RoleSelectionPage';
import { CandidateLoginPage } from './pages/public/CandidateLoginPage';
import { CandidateRegisterPage } from './pages/public/CandidateRegisterPage';
import { CompanyLoginPage } from './pages/public/CompanyLoginPage';
import { CompanyRegisterPage } from './pages/public/CompanyRegisterPage';
import { AboutPage } from './pages/public/AboutPage';
import { FeaturesPage } from './pages/public/FeaturesPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { FaqPage } from './pages/public/FaqPage';

// Candidate Pages
import { CandidateDashboard } from './pages/candidate/CandidateDashboard';
import { ResumeUploadPage } from './pages/candidate/ResumeUploadPage';
import { MySkillsPage } from './pages/candidate/MySkillsPage';
import { SkillGapPage } from './pages/candidate/SkillGapPage';
import { RecommendedJobsPage } from './pages/candidate/RecommendedJobsPage';
import { JobDetailsPage } from './pages/candidate/JobDetailsPage';
import { ApplicationsPage } from './pages/candidate/ApplicationsPage';
import { CareerRoadmapPage } from './pages/candidate/CareerRoadmapPage';
import { AiAssistantPage } from './pages/candidate/AiAssistantPage';

// Company Pages
import { CompanyDashboard } from './pages/company/CompanyDashboard';
import { CompanyVerificationPage } from './pages/company/CompanyVerificationPage';
import { PostJobPage } from './pages/company/PostJobPage';
import { ApplicantManagementPage } from './pages/company/ApplicantManagementPage';
import { CandidateSearchPage } from './pages/company/CandidateSearchPage';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/role-selection" element={<RoleSelectionPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/faq" element={<FaqPage />} />

              <Route path="/candidate/login" element={<CandidateLoginPage />} />
              <Route path="/candidate/register" element={<CandidateRegisterPage />} />
              <Route path="/company/login" element={<CompanyLoginPage />} />
              <Route path="/company/register" element={<CompanyRegisterPage />} />

              {/* Candidate Protected Routes */}
              <Route 
                path="/candidate/dashboard" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><CandidateDashboard /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/resume-scanner" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><ResumeUploadPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/my-skills" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><MySkillsPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/skill-gap" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><SkillGapPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/jobs" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><RecommendedJobsPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/jobs/:id" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><JobDetailsPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/applications" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><ApplicationsPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/roadmap" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><CareerRoadmapPage /></ProtectedRoute>} 
              />
              <Route 
                path="/candidate/ai-assistant" 
                element={<ProtectedRoute allowedRole="CANDIDATE"><AiAssistantPage /></ProtectedRoute>} 
              />

              {/* Company Protected Routes */}
              <Route 
                path="/company/dashboard" 
                element={<ProtectedRoute allowedRole="COMPANY"><CompanyDashboard /></ProtectedRoute>} 
              />
              <Route 
                path="/company/verification" 
                element={<ProtectedRoute allowedRole="COMPANY"><CompanyVerificationPage /></ProtectedRoute>} 
              />
              <Route 
                path="/company/post-job" 
                element={<ProtectedRoute allowedRole="COMPANY"><PostJobPage /></ProtectedRoute>} 
              />
              <Route 
                path="/company/applicants" 
                element={<ProtectedRoute allowedRole="COMPANY"><ApplicantManagementPage /></ProtectedRoute>} 
              />
              <Route 
                path="/company/candidate-search" 
                element={<ProtectedRoute allowedRole="COMPANY"><CandidateSearchPage /></ProtectedRoute>} 
              />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
