import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { Briefcase, Sparkles, Plus, Loader2, AlertCircle } from 'lucide-react';

export const PostJobPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: 'Full Stack AI Software Engineer',
    description: 'We are seeking an ambitious Software Engineer to construct scalable enterprise web platforms and integrate LLM microservices using React, Node.js, TypeScript, Python, PostgreSQL, and Docker.',
    responsibilities: 'Design robust REST APIs, build modern React interfaces, optimize database queries, containerize microservices.',
    experience: '2-4 years',
    education: 'B.Tech / B.E. / M.S. in Computer Science',
    salaryMin: '110000',
    salaryMax: '150000',
    currency: 'USD',
    location: 'San Francisco, CA',
    remoteType: 'HYBRID',
    employmentType: 'FULL_TIME',
    requiredSkillsStr: 'React, Node.js, TypeScript, Python',
    preferredSkillsStr: 'Docker, PostgreSQL, AWS'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const requiredSkills = formData.requiredSkillsStr.split(',').map(s => s.trim()).filter(Boolean);
    const preferredSkills = formData.preferredSkillsStr.split(',').map(s => s.trim()).filter(Boolean);

    try {
      const res = await api.post('/jobs', {
        ...formData,
        requiredSkills,
        preferredSkills
      });

      if (res.data.success) {
        alert('Job posted successfully ✓ (AI Skill Extraction Applied)');
        navigate('/company/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to post job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AUTOMATED AI SKILL EXTRACTOR
        </div>
        <h1 className="text-3xl font-extrabold text-white">Post New Job Opening</h1>
        <p className="text-sm text-slate-400">Our AI service automatically parses job descriptions to isolate technical requirements for candidate matching.</p>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-cyan-500/30 space-y-6">
        
        {error && (
          <div className="p-3 bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Job Title *</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              placeholder="e.g. Senior Backend Engineer"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Location *</label>
            <input 
              type="text" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              placeholder="San Francisco, CA"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Work Type</label>
            <select
              name="remoteType"
              value={formData.remoteType}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="REMOTE">Remote</option>
              <option value="HYBRID">Hybrid</option>
              <option value="ON_SITE">On-Site</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Minimum Salary ($/yr)</label>
            <input 
              type="number" 
              name="salaryMin"
              value={formData.salaryMin}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              placeholder="100000"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Maximum Salary ($/yr)</label>
            <input 
              type="number" 
              name="salaryMax"
              value={formData.salaryMax}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              placeholder="150000"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Required Experience</label>
            <input 
              type="text" 
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              placeholder="e.g. 2-4 years"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Education Requirement</label>
            <input 
              type="text" 
              name="education"
              value={formData.education}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
              placeholder="B.Tech / CS Degree"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Required Technical Skills (Comma separated)</label>
            <input 
              type="text" 
              name="requiredSkillsStr"
              value={formData.requiredSkillsStr}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              placeholder="React, Node.js, TypeScript, Python, SQL"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Skills (Optional, comma separated)</label>
            <input 
              type="text" 
              name="preferredSkillsStr"
              value={formData.preferredSkillsStr}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              placeholder="Docker, AWS, Kubernetes"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Job Description *</label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">Key Responsibilities</label>
            <textarea
              name="responsibilities"
              rows={3}
              value={formData.responsibilities}
              onChange={handleChange}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="md:col-span-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-cyan-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Post Job Opening'}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
