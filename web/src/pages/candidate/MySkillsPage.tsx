import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { 
  Layers, Plus, Trash2, CheckCircle2, Sparkles, Loader2, Filter
} from 'lucide-react';

const CATEGORIES = [
  { id: 'PROGRAMMING', label: 'Programming Languages', defaultSkills: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'Dart'] },
  { id: 'WEB', label: 'Web Technologies', defaultSkills: ['HTML', 'CSS', 'React', 'Node.js', 'Express', 'Tailwind CSS'] },
  { id: 'DATABASE', label: 'Databases', defaultSkills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'Redis'] },
  { id: 'CLOUD', label: 'Cloud Infrastructure', defaultSkills: ['AWS', 'Azure', 'Google Cloud', 'Kubernetes'] },
  { id: 'AIML', label: 'AI & Machine Learning', defaultSkills: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NLP', 'Scikit-learn'] },
  { id: 'TOOLS', label: 'Developer Tools', defaultSkills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman'] }
];

export const MySkillsPage: React.FC = () => {
  const [userSkills, setUserSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [customSkill, setCustomSkill] = useState('');
  const [customCategory, setCustomCategory] = useState('PROGRAMMING');
  const [customProficiency, setCustomProficiency] = useState<'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'>('INTERMEDIATE');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await api.get('/candidate/dashboard');
      if (res.data.success) {
        setUserSkills(res.data.data.candidate.skills || []);
      }
    } catch (e) {
      console.error('Failed to load candidate skills');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async (skillName: string, category: string, proficiency: string) => {
    try {
      const res = await api.post('/candidate/skills', { skillName, category, proficiency });
      if (res.data.success) {
        fetchSkills();
      }
    } catch (e) {
      alert('Failed to add skill');
    }
  };

  const handleRemoveSkill = async (id: string) => {
    try {
      const res = await api.delete(`/candidate/skills/${id}`);
      if (res.data.success) {
        setUserSkills(prev => prev.filter(s => s.id !== id));
      }
    } catch (e) {
      alert('Failed to remove skill');
    }
  };

  const isSkillSelected = (skillName: string) => {
    return userSkills.some(s => s.skillName.toLowerCase() === skillName.toLowerCase());
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> SKILL INVENTORY MANAGEMENT
        </div>
        <h1 className="text-3xl font-extrabold text-white">My Technical Skills & Proficiency</h1>
        <p className="text-sm text-slate-400">Manage your technical skill inventory and set your proficiency level (Beginner, Intermediate, Advanced).</p>
      </div>

      {/* ADD CUSTOM SKILL CARD */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Add Custom Skill</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input 
            type="text" 
            value={customSkill}
            onChange={e => setCustomSkill(e.target.value)}
            placeholder="Skill Name (e.g. GraphQL, Rust)"
            className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 sm:col-span-1"
          />
          <select
            value={customCategory}
            onChange={e => setCustomCategory(e.target.value)}
            className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
          >
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
          <select
            value={customProficiency}
            onChange={e => setCustomProficiency(e.target.value as any)}
            className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
          >
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </select>
          <button
            onClick={() => {
              if (customSkill.trim()) {
                handleAddSkill(customSkill.trim(), customCategory, customProficiency);
                setCustomSkill('');
              }
            }}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-indigo-600/30"
          >
            <Plus className="w-4 h-4" /> Add Skill
          </button>
        </div>
      </div>

      {/* SELECTED SKILLS SUMMARY */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Active Inventory ({userSkills.length})
          </h3>
          <span className="text-xs text-slate-400">Comparing manual entry vs resume extraction</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {userSkills.map((sk) => (
            <div 
              key={sk.id}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white group"
            >
              <span className="font-semibold text-indigo-300">{sk.skillName}</span>
              <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                sk.proficiency === 'ADVANCED' ? 'bg-emerald-950 text-emerald-300' :
                sk.proficiency === 'INTERMEDIATE' ? 'bg-indigo-950 text-indigo-300' :
                'bg-slate-800 text-slate-400'
              }`}>
                {sk.proficiency}
              </span>
              <span className="text-[9px] text-slate-500">[{sk.source}]</span>
              <button 
                onClick={() => handleRemoveSkill(sk.id)}
                className="text-slate-500 hover:text-rose-400 ml-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <h4 className="font-bold text-white text-sm border-b border-slate-800 pb-2">{cat.label}</h4>
            <div className="flex flex-wrap gap-2">
              {cat.defaultSkills.map((skName) => {
                const selected = isSkillSelected(skName);
                return (
                  <button
                    key={skName}
                    onClick={() => {
                      if (!selected) {
                        handleAddSkill(skName, cat.id, 'INTERMEDIATE');
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      selected 
                        ? 'bg-indigo-950/80 border-indigo-500/50 text-indigo-300' 
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {selected ? '✓ ' : '+ '}{skName}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
