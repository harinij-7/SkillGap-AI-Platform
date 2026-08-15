import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { 
  User, CheckCircle2, AlertCircle, Calendar, Sparkles, Loader2, Send, FileText 
} from 'lucide-react';

const STAGES = ['APPLIED', 'UNDER_REVIEW', 'SHORTLISTED', 'INTERVIEW', 'ACCEPTED', 'REJECTED'];

export const ApplicantManagementPage: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedApp, setSelectedApp] = useState<any>(null);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [showRejectionModal, setShowRejectionModal] = useState(false);

  // Interview form state
  const [scheduledAt, setScheduledAt] = useState('2026-08-20T10:00');
  const [interviewType, setInterviewType] = useState('TECHNICAL');
  const [meetingLink, setMeetingLink] = useState('https://meet.google.com/skillgap-interview-demo');

  // Rejection form state
  const [reasonCategory, setReasonCategory] = useState('Missing Technical Skills');
  const [customNotes, setCustomNotes] = useState('Requires deeper hands-on containerization and cloud infrastructure experience.');
  const [missingSkillsInput, setMissingSkillsInput] = useState('Docker, Kubernetes, AWS');

  useEffect(() => {
    fetchApplicants();
  }, []);

  const fetchApplicants = async () => {
    try {
      const res = await api.get('/applications/company');
      if (res.data.success) {
        setApplications(res.data.applications);
      }
    } catch (e) {
      console.error('Failed to fetch applicants');
    } finally {
      setLoading(false);
    }
  };

  const handleStageChange = async (appId: string, newStatus: string) => {
    try {
      const res = await api.patch(`/applications/${appId}/status`, { status: newStatus });
      if (res.data.success) {
        setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
      }
    } catch (e) {
      alert('Failed to update stage');
    }
  };

  const handleScheduleInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;

    try {
      const res = await api.post('/interviews', {
        applicationId: selectedApp.id,
        scheduledAt,
        interviewType,
        meetingLink
      });

      if (res.data.success) {
        alert('Interview scheduled successfully and invitation sent ✓');
        setShowInterviewModal(false);
        fetchApplicants();
      }
    } catch (e) {
      alert('Failed to schedule interview');
    }
  };

  const handleRejectionFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;

    const missingSkills = missingSkillsInput.split(',').map(s => s.trim()).filter(Boolean);

    try {
      const res = await api.post(`/applications/${selectedApp.id}/feedback`, {
        reasonCategory,
        customNotes,
        missingSkills
      });

      if (res.data.success) {
        alert('Rejection feedback submitted & AI Improvement Plan sent to candidate ✓');
        setShowRejectionModal(false);
        fetchApplicants();
      }
    } catch (e) {
      alert('Failed to submit rejection feedback');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <User className="w-3.5 h-3.5 text-cyan-400" /> RECRUITER APPLICANT KANBAN
        </div>
        <h1 className="text-3xl font-extrabold text-white">Applicant Management Pipeline</h1>
        <p className="text-sm text-slate-400">Drag and drop or click stage selectors to update applicant stages, schedule interviews, and issue feedback.</p>
      </div>

      {/* KANBAN BOARD COLUMNS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 overflow-x-auto custom-scrollbar pb-4">
        {STAGES.map((stage) => {
          const appsInStage = applications.filter(a => a.status === stage);
          return (
            <div key={stage} className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3 min-w-[200px]">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-slate-300">{stage.replace('_', ' ')}</span>
                <span className="w-5 h-5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-300 flex items-center justify-center">
                  {appsInStage.length}
                </span>
              </div>

              <div className="space-y-3">
                {appsInStage.map((app) => (
                  <div key={app.id} className="glass-card p-4 rounded-xl border border-slate-800 space-y-3">
                    <div>
                      <h4 className="font-bold text-white text-xs">{app.candidate?.fullName}</h4>
                      <p className="text-[10px] text-slate-400">{app.job?.title}</p>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-extrabold text-emerald-400">{app.matchScore}% Match</span>
                      <span className="text-[10px] text-indigo-300 font-semibold">ATS: {app.candidate?.resumes?.[0]?.overallScore || 78}/100</span>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-800/80">
                      
                      <select
                        value={app.status}
                        onChange={(e) => handleStageChange(app.id, e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-[10px] text-white rounded p-1"
                      >
                        {STAGES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>

                      <button
                        onClick={() => { setSelectedApp(app); setShowInterviewModal(true); }}
                        className="px-2 py-1 bg-indigo-950 border border-indigo-500/40 text-indigo-300 text-[10px] font-bold rounded hover:bg-indigo-900"
                      >
                        📅 Schedule Interview
                      </button>

                      <button
                        onClick={() => { setSelectedApp(app); setShowRejectionModal(true); }}
                        className="px-2 py-1 bg-rose-950 border border-rose-500/40 text-rose-300 text-[10px] font-bold rounded hover:bg-rose-900"
                      >
                        ✕ Reject with Feedback
                      </button>

                    </div>
                  </div>
                ))}
              </div>

            </div>
          );
        })}
      </div>

      {/* SCHEDULE INTERVIEW MODAL */}
      {showInterviewModal && selectedApp && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-panel p-6 rounded-2xl border border-indigo-500/40 max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-white">Schedule Technical Interview</h3>
            <p className="text-xs text-slate-400">Candidate: {selectedApp.candidate?.fullName} ({selectedApp.job?.title})</p>

            <form onSubmit={handleScheduleInterview} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Date & Time</label>
                <input 
                  type="datetime-local" 
                  value={scheduledAt}
                  onChange={e => setScheduledAt(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Interview Type</label>
                <select
                  value={interviewType}
                  onChange={e => setInterviewType(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                >
                  <option value="TECHNICAL">Technical Round</option>
                  <option value="HR">HR Culture Fit</option>
                  <option value="SYSTEM_DESIGN">System Design</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Meeting Link</label>
                <input 
                  type="url" 
                  value={meetingLink}
                  onChange={e => setMeetingLink(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowInterviewModal(false)} className="px-4 py-2 glass-card text-xs text-slate-300">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl">Confirm & Send Invite</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REJECTION FEEDBACK MODAL */}
      {showRejectionModal && selectedApp && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="glass-panel p-6 rounded-2xl border border-rose-500/40 max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-white">Provide Rejection Feedback & Skill Gaps</h3>
            <p className="text-xs text-slate-400">Help candidate improve by providing exact missing skills.</p>

            <form onSubmit={handleRejectionFeedback} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Reason Category</label>
                <select
                  value={reasonCategory}
                  onChange={e => setReasonCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                >
                  <option value="Missing Technical Skills">Missing Technical Skills</option>
                  <option value="Insufficient Experience">Insufficient Experience</option>
                  <option value="Education Mismatch">Education Mismatch</option>
                  <option value="Location Mismatch">Location Mismatch</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Missing Skills List (Comma separated)</label>
                <input 
                  type="text" 
                  value={missingSkillsInput}
                  onChange={e => setMissingSkillsInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Custom Recruiter Notes</label>
                <textarea
                  rows={3}
                  value={customNotes}
                  onChange={e => setCustomNotes(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowRejectionModal(false)} className="px-4 py-2 glass-card text-xs text-slate-300">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-rose-600 text-white font-bold text-xs rounded-xl">Submit Feedback & Generate Plan</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
