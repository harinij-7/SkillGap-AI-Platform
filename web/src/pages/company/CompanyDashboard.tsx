import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  Building2, Briefcase, User, CheckCircle2, ShieldCheck, 
  Sparkles, Plus, Loader2, ArrowUpRight, BarChart3
} from 'lucide-react';

export const CompanyDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/company/dashboard');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (e) {
      console.error('Failed to load company dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
      </div>
    );
  }

  const { company, stats, recentJobs, recentApplicants } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* HEADER BANNER */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-2">
            <Building2 className="w-3.5 h-3.5 text-cyan-400" /> RECRUITER PORTAL
            {company?.verificationStatus === 'VERIFIED' && (
              <span className="text-emerald-400 font-bold ml-1">✓ Verified Company</span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {company?.companyName} Hiring Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Industry: {company?.industry || 'Artificial Intelligence'} • Location: {company?.location || 'San Francisco, CA'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link 
            to="/company/post-job"
            className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-cyan-600/25 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Post New Job
          </Link>
          <Link 
            to="/company/verification"
            className="px-4 py-2 glass-card text-slate-200 hover:text-white font-semibold rounded-xl text-xs flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> Verification Status
          </Link>
        </div>
      </div>

      {/* METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Total Jobs Posted</span>
            <div className="text-3xl font-black text-white mt-1">{stats?.totalJobs}</div>
            <span className="text-[10px] text-cyan-400 font-semibold mt-1 block">{stats?.activeJobs} Active Listings</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-600/20 text-cyan-400 flex items-center justify-center font-bold">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Total Applicants</span>
            <div className="text-3xl font-black text-white mt-1">{stats?.totalApplicants}</div>
            <Link to="/company/applicants" className="text-[10px] text-indigo-400 font-semibold hover:underline mt-1 block">
              Manage Kanban Board →
            </Link>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
            <User className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Shortlisted Candidates</span>
            <div className="text-3xl font-black text-amber-400 mt-1">{stats?.shortlistedCount}</div>
            <span className="text-[10px] text-slate-400 mt-1 block">Ready for interviews</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 font-medium">Accepted Offers</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">{stats?.acceptedCount}</div>
            <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">✓ Conversion Rate 100%</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* RECENT POSTED JOBS */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-400" /> Active Job Listings
          </h2>
          <Link to="/company/post-job" className="text-xs text-cyan-400 font-semibold hover:underline">
            + Post Job
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentJobs?.map((job: any) => (
            <div key={job.id} className="glass-card p-6 rounded-2xl space-y-3 border border-slate-800">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-white text-base">{job.title}</h3>
                  <p className="text-xs text-slate-400">{job.location} ({job.remoteType}) • {job.employmentType}</p>
                </div>
                <span className="px-2.5 py-1 bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold text-xs rounded-lg">
                  {job.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {job.jobSkills?.map((js: any, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-900 border border-slate-700 text-cyan-300 rounded text-[11px]">
                    {js.skillName}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-slate-800 text-xs text-slate-400">
                <span>Applicants: <strong className="text-white">{job.applications?.length || 0}</strong></span>
                <Link to="/company/applicants" className="text-cyan-400 font-bold hover:underline flex items-center gap-1">
                  View Candidates <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
