import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  Building2, MapPin, DollarSign, Briefcase, CheckCircle2, 
  AlertCircle, Sparkles, Loader2, Send, FileText, ArrowLeft 
} from 'lucide-react';

export const JobDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [generatingLetter, setGeneratingLetter] = useState(false);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      if (res.data.success) {
        setJob(res.data.job);
      }
    } catch (e) {
      console.error('Failed to load job details');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCoverLetter = async () => {
    setGeneratingLetter(true);
    try {
      const res = await api.post('/ai/cover-letter', { jobId: id });
      if (res.data.success) {
        setCoverLetter(res.data.coverLetter);
      }
    } catch (e) {
      alert('Failed to generate AI cover letter');
    } finally {
      setGeneratingLetter(false);
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplying(true);

    try {
      const res = await api.post('/applications', {
        jobId: id,
        coverLetter
      });

      if (res.data.success) {
        alert('Application submitted successfully ✓');
        setShowApplyModal(false);
        navigate('/candidate/applications');
      }
    } catch (e: any) {
      alert(e.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (!job) {
    return <div className="text-center py-12 text-slate-400">Job not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-semibold"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Jobs List
      </button>

      {/* HEADER CARD WITH MATCH HIGHLIGHT */}
      <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            {job.company?.companyName}
          </div>
          <h1 className="text-3xl font-extrabold text-white">{job.title}</h1>
          <p className="text-xs text-slate-400 flex items-center gap-4">
            <span>📍 {job.location} ({job.remoteType})</span>
            <span>💰 ${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()} / yr</span>
            <span>💼 {job.experience}</span>
          </p>
        </div>

        <div className="flex flex-col items-end gap-3 shrink-0">
          <div className="px-5 py-2 bg-emerald-950/90 border border-emerald-500/60 text-emerald-300 font-black text-2xl rounded-2xl shadow-lg">
            {job.matchScore}% Match
          </div>
          {job.hasApplied ? (
            <span className="px-4 py-2 bg-slate-800 text-emerald-400 font-bold text-xs rounded-xl">
              ✓ Applied
            </span>
          ) : (
            <button
              onClick={() => setShowApplyModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Apply Now
            </button>
          )}
        </div>
      </div>

      {/* AI MATCH BREAKDOWN & EXPLANATION */}
      <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" /> AI Compatibility Breakdown
        </h3>
        
        <div className="p-4 bg-slate-900/80 rounded-xl text-xs text-slate-300 border border-slate-800 space-y-2">
          <p className="font-semibold text-indigo-300">{job.explanation}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 bg-emerald-950/40 rounded-xl border border-emerald-500/30 space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase">Matched Skills ({job.matchedSkills?.length})</span>
            <div className="flex flex-wrap gap-1.5">
              {job.matchedSkills?.map((s: string, i: number) => (
                <span key={i} className="px-2.5 py-1 bg-emerald-900/60 text-emerald-300 text-xs font-medium rounded-md">
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 bg-rose-950/40 rounded-xl border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase">Missing Skill Gaps ({job.missingSkills?.length})</span>
            <div className="flex flex-wrap gap-1.5">
              {job.missingSkills?.map((s: string, i: number) => (
                <span key={i} className="px-2.5 py-1 bg-rose-900/60 text-rose-300 text-xs font-medium rounded-md">
                  ✕ {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* JOB DESCRIPTION & RESPONSIBILITIES */}
      <div className="glass-card p-8 rounded-2xl border border-slate-800 space-y-6">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-white">Job Description</h3>
          <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{job.description}</p>
        </div>

        {job.responsibilities && (
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white">Key Responsibilities</h3>
            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">{job.responsibilities}</p>
          </div>
        )}
      </div>

      {/* APPLICATION MODAL */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-panel p-8 rounded-2xl border border-indigo-500/40 max-w-2xl w-full space-y-6">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Submit Job Application</h3>
                <p className="text-xs text-slate-400">{job.title} at {job.company?.companyName}</p>
              </div>
              <button onClick={() => setShowApplyModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-300">Cover Letter</label>
                  <button
                    type="button"
                    onClick={handleGenerateCoverLetter}
                    disabled={generatingLetter}
                    className="text-xs text-cyan-400 font-bold hover:underline flex items-center gap-1"
                  >
                    {generatingLetter ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <><Sparkles className="w-3.5 h-3.5" /> Generate AI Cover Letter</>}
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  placeholder="Paste or generate cover letter expressing why you match this position..."
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="px-5 py-2.5 glass-card text-slate-300 text-xs font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={applying}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-600/30 disabled:opacity-50"
                >
                  {applying ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit Application'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
