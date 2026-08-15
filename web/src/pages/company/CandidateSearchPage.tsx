import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Compass, Search, Sparkles, Loader2, User, Layers, FileText } from 'lucide-react';

export const CandidateSearchPage: React.FC = () => {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [skillsRequiredStr, setSkillsRequiredStr] = useState('React, Node.js, Python, SQL');

  useEffect(() => {
    runSearch();
  }, []);

  const runSearch = async () => {
    setLoading(true);
    const skillsRequired = skillsRequiredStr.split(',').map(s => s.trim()).filter(Boolean);

    try {
      const res = await api.post('/company/candidates/search', { skillsRequired });
      if (res.data.success) {
        setCandidates(res.data.candidates);
      }
    } catch (e) {
      console.error('Candidate search error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI CANDIDATE RECOMENDER
        </div>
        <h1 className="text-3xl font-extrabold text-white">AI Candidate Search & Compatibility Radar</h1>
        <p className="text-sm text-slate-400">Discover and rank registered talent based on your required skill matrix and ATS scores.</p>
      </div>

      {/* SEARCH FORM */}
      <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 space-y-4">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Required Technical Skills (Comma separated)</label>
        <div className="flex gap-3">
          <input 
            type="text" 
            value={skillsRequiredStr}
            onChange={e => setSkillsRequiredStr(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
            placeholder="e.g. React, Node.js, TypeScript, Python, SQL"
          />
          <button
            onClick={runSearch}
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-600/30 flex items-center gap-1.5"
          >
            <Search className="w-4 h-4" /> Run AI Match
          </button>
        </div>
      </div>

      {/* RANKED CANDIDATES LIST */}
      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-cyan-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {candidates.map((cand) => (
            <div key={cand.id} className="glass-card p-6 rounded-2xl space-y-4 border border-slate-800">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold text-white text-lg">{cand.fullName}</h3>
                  <p className="text-xs text-slate-400">{cand.desiredRole} • {cand.location}</p>
                  <p className="text-[11px] text-slate-500">{cand.education} ({cand.college})</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-emerald-400 block">{cand.matchScore}% Match</span>
                  <span className="text-[10px] text-indigo-300 font-semibold">ATS Score: {cand.resumeScore}/100</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-slate-300">Candidate Skills:</span>
                <div className="flex flex-wrap gap-1.5">
                  {cand.skills?.map((sk: any, idx: number) => (
                    <span key={idx} className="px-2 py-0.5 bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 rounded text-[11px] font-medium">
                      ✓ {sk.skillName}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-slate-900/80 rounded-xl text-xs text-slate-300 border border-slate-800">
                <span className="font-semibold text-cyan-400">AI Compatibility Explanation:</span> {cand.explanation}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
