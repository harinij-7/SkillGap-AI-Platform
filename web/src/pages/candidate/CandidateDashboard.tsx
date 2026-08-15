import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  FileText, Award, Layers, CheckCircle2, Zap, ArrowUpRight, 
  Sparkles, Compass, Target, Clock, AlertCircle, Loader2
} from 'lucide-react';

export const CandidateDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/candidate/dashboard');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (e) {
      console.error('Failed to load candidate dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const { candidate, resumeScore, skillsCount, applicationsCount, topRecommendations, applications } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* HEADER BANNER */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-indigo-500/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI CANDIDATE PORTAL
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome back, {candidate?.fullName}! 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Target Role: <strong className="text-indigo-300">{candidate?.desiredRole || 'Software Engineer'}</strong> • {candidate?.location || 'San Francisco, CA'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link 
            to="/candidate/resume-scanner"
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/25 flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" /> Scan Resume
          </Link>
          <Link 
            to="/candidate/skill-gap"
            className="px-4 py-2 glass-card text-slate-200 hover:text-white font-semibold rounded-xl text-xs flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4 text-emerald-400" /> View Skill Gaps
          </Link>
        </div>
      </div>

      {/* METRIC GAUGES & METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Resume Score Indicator */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">ATS Resume Score</span>
            <div className="text-3xl font-black text-white mt-1 flex items-baseline gap-1">
              <span>{resumeScore}</span>
              <span className="text-xs text-slate-500 font-normal">/100</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">✓ High ATS Compatibility</span>
          </div>
          <div className="w-14 h-14 rounded-full bg-indigo-600/20 border-4 border-indigo-500/40 flex items-center justify-center font-black text-indigo-300 text-lg">
            {resumeScore}%
          </div>
        </div>

        {/* Technical Skills Inventory */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Skills Inventory</span>
            <div className="text-3xl font-black text-white mt-1">
              {skillsCount}
            </div>
            <Link to="/candidate/my-skills" className="text-[10px] text-indigo-400 font-semibold hover:underline mt-1 block">
              Manage Skill List →
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        {/* Active Job Applications */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Job Applications</span>
            <div className="text-3xl font-black text-white mt-1">
              {applicationsCount}
            </div>
            <Link to="/candidate/applications" className="text-[10px] text-amber-400 font-semibold hover:underline mt-1 block">
              Track Stage Kanban →
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Career Readiness */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Career Readiness</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">
              88%
            </div>
            <Link to="/candidate/roadmap" className="text-[10px] text-emerald-400 font-semibold hover:underline mt-1 block">
              30-Day Growth Plan →
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
            <Target className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* TOP RECOMMENDED JOBS (AI RANKED) */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" /> Smart Recommended Jobs (Ranked by Compatibility)
            </h2>
            <p className="text-xs text-slate-400">Jobs matched against your skill matrix and ATS resume score</p>
          </div>
          <Link to="/candidate/jobs" className="text-xs text-indigo-400 font-semibold hover:underline">
            View All Jobs →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topRecommendations?.map((job: any) => (
            <div key={job.id} className="glass-card p-6 rounded-2xl space-y-4 border border-slate-800 hover:border-indigo-500/50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-white text-base">{job.title}</h3>
                  <p className="text-xs text-slate-400">{job.company?.companyName} • {job.location}</p>
                </div>
                <div className="px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-extrabold text-sm rounded-lg">
                  {job.matchScore}% Match
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {job.matchedSkills?.map((s: string, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 rounded text-[11px] font-medium">
                    ✓ {s}
                  </span>
                ))}
                {job.missingSkills?.map((s: string, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 bg-rose-950/60 border border-rose-500/30 text-rose-300 rounded text-[11px] font-medium">
                    ✕ {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                <span className="text-slate-400">${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()} / yr</span>
                <Link to={`/candidate/jobs/${job.id}`} className="text-indigo-400 font-semibold flex items-center gap-1 hover:underline">
                  View Match Breakdown <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
