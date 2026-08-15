import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { 
  Compass, Target, AlertCircle, CheckCircle2, Sparkles, Loader2, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const TARGET_ROLES = [
  'Full Stack Engineer',
  'Software Engineer',
  'Frontend Developer',
  'Backend Engineer',
  'AI / ML Engineer'
];

export const SkillGapPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState('Full Stack Engineer');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGapAnalysis(selectedRole);
  }, [selectedRole]);

  const fetchGapAnalysis = async (role: string) => {
    setLoading(true);
    try {
      const res = await api.get(`/candidate/skill-gap?targetRole=${encodeURIComponent(role)}`);
      if (res.data.success) {
        setAnalysis(res.data.data);
      }
    } catch (e) {
      console.error('Failed to load skill gap analysis');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI SKILL GAP DETECTOR
        </div>
        <h1 className="text-3xl font-extrabold text-white">Target Role Skill Gap Analysis</h1>
        <p className="text-sm text-slate-400">Select your target career role to compare your active skills against top software industry standards.</p>
      </div>

      {/* TARGET ROLE SELECTOR */}
      <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 space-y-4">
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Select Desired Target Role</label>
        <div className="flex flex-wrap gap-3">
          {TARGET_ROLES.map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                selectedRole === role
                  ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/30'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
        </div>
      ) : analysis && (
        <div className="space-y-8">
          
          {/* GAP SCORE GAUGE & OVERVIEW */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            <div className="glass-panel p-6 rounded-2xl border border-emerald-500/40 text-center space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Skill Compatibility Score</span>
              <div className="text-5xl font-black text-emerald-400">{analysis.gapScore}%</div>
              <span className="text-xs text-slate-300 font-medium block">Target: {analysis.targetRole}</span>
            </div>

            <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Required Skills for {analysis.targetRole}</h3>
              <div className="flex flex-wrap gap-2">
                {analysis.requiredSkills?.map((reqSkill: string, idx: number) => {
                  const isMissing = analysis.missingSkills?.includes(reqSkill);
                  return (
                    <span 
                      key={idx}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                        isMissing 
                          ? 'bg-rose-950/60 border-rose-500/40 text-rose-300' 
                          : 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                      }`}
                    >
                      {isMissing ? '✕ ' : '✓ '}{reqSkill}
                    </span>
                  );
                })}
              </div>
            </div>

          </div>

          {/* SKILL STRENGTHS VS SKILL GAPS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Strengths */}
            <div className="glass-card p-6 rounded-2xl border border-emerald-500/30 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Skill Strengths & Proficiencies
              </h3>
              <div className="space-y-3 text-xs">
                {analysis.strongSkills?.map((s: string, i: number) => (
                  <div key={i} className="flex justify-between items-center p-2.5 bg-slate-900/60 rounded-xl border border-slate-800">
                    <span className="font-semibold text-white">{s}</span>
                    <span className="px-2 py-0.5 bg-emerald-950 text-emerald-300 font-bold rounded">Strong</span>
                  </div>
                ))}
                {analysis.intermediateSkills?.map((s: string, i: number) => (
                  <div key={i} className="flex justify-between items-center p-2.5 bg-slate-900/60 rounded-xl border border-slate-800">
                    <span className="font-semibold text-white">{s}</span>
                    <span className="px-2 py-0.5 bg-indigo-950 text-indigo-300 font-bold rounded">Intermediate</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Missing Gaps */}
            <div className="glass-card p-6 rounded-2xl border border-rose-500/30 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-400" /> Identified Skill Gaps (To Master)
              </h3>
              <div className="space-y-3 text-xs">
                {analysis.missingSkills?.map((m: string, i: number) => (
                  <div key={i} className="flex justify-between items-center p-2.5 bg-rose-950/40 rounded-xl border border-rose-500/30 text-rose-200">
                    <span className="font-semibold">{m}</span>
                    <span className="px-2 py-0.5 bg-rose-900/80 text-rose-300 font-bold rounded">Missing</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* AI IMPROVEMENT PLAN CTA */}
          <div className="glass-panel p-6 rounded-2xl border border-indigo-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-white text-base">Ready to Bridge Your Skill Gaps?</h4>
              <p className="text-xs text-slate-300">Generate a personalized 30-day week-by-week growth roadmap tailored to your missing skills.</p>
            </div>
            <Link 
              to="/candidate/roadmap" 
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 shrink-0"
            >
              Start 30-Day Growth Plan <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      )}

    </div>
  );
};
