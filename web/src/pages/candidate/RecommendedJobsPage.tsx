import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  Briefcase, Search, Filter, Bookmark, CheckCircle2, Zap, Loader2, ArrowUpRight 
} from 'lucide-react';

export const RecommendedJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [remoteType, setRemoteType] = useState('');
  const [sortBy, setSortBy] = useState('match');

  useEffect(() => {
    fetchJobs();
  }, [search, location, remoteType, sortBy]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (location) params.append('location', location);
      if (remoteType) params.append('remoteType', remoteType);
      if (sortBy) params.append('sortBy', sortBy);

      const res = await api.get(`/jobs?${params.toString()}`);
      if (res.data.success) {
        setJobs(res.data.jobs);
      }
    } catch (e) {
      console.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSave = async (e: React.MouseEvent, jobId: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await api.post(`/jobs/${jobId}/save`);
      if (res.data.success) {
        setJobs(prev => prev.map(j => j.id === jobId ? { ...j, isSaved: res.data.isSaved } : j));
      }
    } catch (e) {
      alert('Failed to save job');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 text-amber-400" /> SMART JOB RECOMMENDATION SYSTEM
        </div>
        <h1 className="text-3xl font-extrabold text-white">AI-Ranked Compatible Jobs</h1>
        <p className="text-sm text-slate-400">Jobs are ranked dynamically by your technical skill matrix, ATS resume score, and background compatibility.</p>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="relative">
            <input 
              type="text" 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by job title or keyword..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white pl-9 focus:outline-none focus:border-indigo-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          </div>

          <div>
            <input 
              type="text" 
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Filter location (e.g. San Francisco)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <select
              value={remoteType}
              onChange={e => setRemoteType(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="">All Work Types</option>
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
              <option value="ON_SITE">On-Site</option>
            </select>
          </div>

          <div>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="match">Rank: Highest Match % First</option>
              <option value="latest">Rank: Latest Postings</option>
            </select>
          </div>

        </div>
      </div>

      {/* JOBS LIST GRID */}
      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map((job) => (
            <div 
              key={job.id} 
              className="glass-card p-6 rounded-2xl space-y-4 border border-slate-800 hover:border-indigo-500/50 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-lg">{job.title}</h3>
                    <p className="text-xs text-slate-400">{job.company?.companyName} • {job.location} ({job.remoteType})</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => handleToggleSave(e, job.id)}
                      className={`p-2 rounded-lg text-slate-400 hover:text-amber-400 ${job.isSaved ? 'text-amber-400 bg-amber-950/40' : 'bg-slate-900'}`}
                      title="Save Job"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    <div className="px-3 py-1 bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 font-extrabold text-sm rounded-xl shadow-sm">
                      {job.matchScore}% Match
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-300 block">Matched Skills ({job.matchedSkills?.length}):</span>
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
                </div>

                <div className="p-3 bg-slate-900/80 rounded-xl text-xs text-slate-300 border border-slate-800">
                  <span className="font-semibold text-indigo-400">AI Match Context:</span> {job.explanation}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                <span className="text-slate-400 font-semibold">${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()} / yr</span>
                <Link 
                  to={`/candidate/jobs/${job.id}`}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/25"
                >
                  View Details & Apply <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
