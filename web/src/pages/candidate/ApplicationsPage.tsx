import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  CheckCircle2, Clock, Calendar, AlertCircle, Sparkles, Loader2, ArrowRight 
} from 'lucide-react';

const STAGES = ['APPLIED', 'UNDER_REVIEW', 'SHORTLISTED', 'INTERVIEW', 'ACCEPTED', 'REJECTED'];

export const ApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFeedback, setSelectedFeedback] = useState<any>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications/candidate');
      if (res.data.success) {
        setApplications(res.data.applications);
      }
    } catch (e) {
      console.error('Failed to load candidate applications');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> LIVE APPLICATION TRACKER
        </div>
        <h1 className="text-3xl font-extrabold text-white">My Job Applications & Status</h1>
        <p className="text-sm text-slate-400">Track your application pipeline across recruitment stages and view recruiter feedback.</p>
      </div>

      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : applications.length === 0 ? (
        <div className="glass-panel p-12 rounded-2xl text-center space-y-4 border border-slate-800">
          <p className="text-sm text-slate-400">You haven't submitted any job applications yet.</p>
          <Link to="/candidate/jobs" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl inline-block">
            Browse Compatible Jobs
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {applications.map((app) => (
            <div key={app.id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{app.job?.title}</h3>
                  <p className="text-xs text-slate-400">{app.job?.company?.companyName} • Applied on {new Date(app.appliedAt).toLocaleDateString()}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-extrabold text-xs rounded-lg">
                    {app.matchScore}% Match
                  </div>
                  <span className={`px-3 py-1 rounded-xl text-xs font-bold ${
                    app.status === 'ACCEPTED' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50' :
                    app.status === 'REJECTED' ? 'bg-rose-950 text-rose-300 border border-rose-500/50' :
                    app.status === 'INTERVIEW' ? 'bg-amber-950 text-amber-300 border border-amber-500/50' :
                    'bg-indigo-950 text-indigo-300 border border-indigo-500/50'
                  }`}>
                    {app.status}
                  </span>
                </div>
              </div>

              {/* TIMELINE PROGRESS FLOW */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-[10px] font-semibold">
                {STAGES.map((stg, i) => {
                  const currentIdx = STAGES.indexOf(app.status);
                  const isPassed = i <= currentIdx;
                  return (
                    <div 
                      key={stg} 
                      className={`p-2 rounded-xl border transition-all ${
                        app.status === stg
                          ? 'bg-indigo-600 border-indigo-400 text-white shadow-md'
                          : isPassed
                          ? 'bg-slate-900 border-slate-700 text-indigo-300'
                          : 'bg-slate-950/40 border-slate-800 text-slate-500'
                      }`}
                    >
                      {stg.replace('_', ' ')}
                    </div>
                  );
                })}
              </div>

              {/* INTERVIEW INVITATION NOTICE */}
              {app.interviews && app.interviews.length > 0 && (
                <div className="p-4 bg-amber-950/60 border border-amber-500/40 rounded-xl space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-amber-300 text-sm">
                    <Calendar className="w-4 h-4" /> Scheduled Interview Invitation
                  </div>
                  <p className="text-slate-200">
                    Date: <strong>{new Date(app.interviews[0].scheduledAt).toLocaleString()}</strong> • Type: {app.interviews[0].interviewType}
                  </p>
                  {app.interviews[0].meetingLink && (
                    <a 
                      href={app.interviews[0].meetingLink} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-cyan-400 font-bold hover:underline block"
                    >
                      Join Interview Meeting →
                    </a>
                  )}
                </div>
              )}

              {/* REJECTION FEEDBACK & SKILL IMPROVEMENT PLAN */}
              {app.feedback && (
                <div className="p-4 bg-rose-950/40 border border-rose-500/30 rounded-xl space-y-3 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-rose-300 text-sm flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-rose-400" /> Recruiter Feedback Received
                    </span>
                    <span className="text-[10px] text-rose-400 font-medium">Reason: {app.feedback.reasonCategory}</span>
                  </div>
                  <p className="text-slate-300">{app.feedback.customNotes || 'Missing required technical skill proficiency.'}</p>
                  
                  <div className="pt-2 flex justify-between items-center border-t border-rose-900/60">
                    <span className="text-slate-400 text-[11px]">AI Improvement Plan Ready ✓</span>
                    <Link 
                      to="/candidate/roadmap" 
                      className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
                    >
                      Start Skill Improvement Plan <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
