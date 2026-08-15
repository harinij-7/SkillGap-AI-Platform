import React, { useState } from 'react';
import { api } from '../../services/api';
import { 
  FileText, Upload, CheckCircle2, AlertCircle, Sparkles, 
  Loader2, Award, Check, RefreshCw, Layers
} from 'lucide-react';

export const ResumeUploadPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [rawText, setRawText] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [successMessage, setSuccessMessage] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');

    try {
      const formData = new FormData();
      if (activeTab === 'upload' && file) {
        formData.append('resume', file);
      } else {
        formData.append('rawText', rawText);
      }

      const res = await api.post('/candidate/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        setResult(res.data.resume);
        setSuccessMessage('Resume successfully analyzed ✓');
      }
    } catch (e: any) {
      alert(e.response?.data?.message || 'Failed to analyze resume');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI ATS RESUME SCANNER
        </div>
        <h1 className="text-3xl font-extrabold text-white">AI Resume Analysis & Score Generator</h1>
        <p className="text-sm text-slate-400">Upload your PDF/DOCX resume or paste your resume text to extract skills and calculate your ATS compatibility score.</p>
      </div>

      {/* UPLOAD & PASTE CONTAINER */}
      <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 space-y-6">
        
        <div className="flex border-b border-slate-800 gap-4">
          <button
            onClick={() => setActiveTab('upload')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'upload' ? 'border-indigo-500 text-indigo-300' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            Upload Resume File (.pdf, .docx)
          </button>
          <button
            onClick={() => setActiveTab('paste')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'paste' ? 'border-indigo-500 text-indigo-300' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
          >
            Paste Plain Resume Text
          </button>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          {activeTab === 'upload' ? (
            <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500 rounded-2xl p-8 text-center space-y-3 bg-slate-900/40 transition-colors">
              <Upload className="w-10 h-10 text-indigo-400 mx-auto animate-bounce" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-white">Choose a PDF or DOCX file to scan</p>
                <p className="text-xs text-slate-400">Supported formats: PDF, DOC, DOCX (Max size: 10MB)</p>
              </div>
              <input 
                type="file" 
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
                className="hidden" 
                id="resume-file-input"
              />
              <label 
                htmlFor="resume-file-input"
                className="inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl cursor-pointer shadow-lg shadow-indigo-600/30"
              >
                {file ? file.name : 'Select File from Computer'}
              </label>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Paste Raw Resume Text</label>
              <textarea 
                rows={6}
                value={rawText}
                onChange={e => setRawText(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                placeholder="Paste your education, skills, projects, and work experience here..."
              />
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || (activeTab === 'upload' && !file) || (activeTab === 'paste' && !rawText.trim())}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-indigo-600/30 flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4" /> Analyze Resume with AI</>}
            </button>
          </div>
        </form>

      </div>

      {/* ANALYSIS RESULT DISPLAY */}
      {successMessage && (
        <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 rounded-2xl flex items-center gap-3 font-semibold text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {result && (
        <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 space-y-8">
          
          {/* OVERALL SCORE & BREAKDOWN */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            <div className="glass-card p-6 rounded-2xl text-center space-y-2 border border-indigo-500/40">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Resume Score</span>
              <div className="text-5xl font-black text-indigo-400">{result.overallScore}<span className="text-lg text-slate-500 font-normal">/100</span></div>
              <span className="text-xs text-emerald-400 font-semibold block">ATS Compatible ✓</span>
            </div>

            <div className="md:col-span-2 glass-card p-6 rounded-2xl space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Detailed Section Breakdown</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Skills Score</span>
                  <strong className="text-indigo-300 text-base">{result.skillsScore}/25</strong>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Experience</span>
                  <strong className="text-indigo-300 text-base">{result.expScore}/20</strong>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Projects</span>
                  <strong className="text-indigo-300 text-base">{result.projScore}/20</strong>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Education</span>
                  <strong className="text-indigo-300 text-base">{result.eduScore}/15</strong>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">Formatting</span>
                  <strong className="text-indigo-300 text-base">{result.formatScore}/10</strong>
                </div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block">ATS Compatibility</span>
                  <strong className="text-indigo-300 text-base">{result.atsScore}/10</strong>
                </div>
              </div>
            </div>

          </div>

          {/* EXTRACTED SKILLS & REVIEW */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" /> Extracted Resume Skills
            </h3>
            <div className="flex flex-wrap gap-2 p-4 bg-slate-900/60 rounded-xl border border-slate-800">
              {result.extractedSkills?.map((skill: string, idx: number) => (
                <span key={idx} className="px-3 py-1 bg-indigo-950/80 border border-indigo-500/40 text-indigo-300 rounded-lg text-xs font-semibold">
                  ✓ {skill}
                </span>
              ))}
            </div>
          </div>

          {/* STRENGTHS, WEAKNESSES & RECOMMENDATIONS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="glass-card p-5 rounded-xl border border-emerald-500/30 space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Strengths</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {result.strengths?.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">✓</span> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-5 rounded-xl border border-rose-500/30 space-y-2">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">Weaknesses</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {result.weaknesses?.map((w: string, i: number) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">✕</span> {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-5 rounded-xl border border-cyan-500/30 space-y-2">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">AI Recommendations</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {result.recommendations?.map((r: string, i: number) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-cyan-400 font-bold">💡</span> {r}
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
