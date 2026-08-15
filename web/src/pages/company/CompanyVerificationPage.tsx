import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { ShieldCheck, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export const CompanyVerificationPage: React.FC = () => {
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [docsText, setDocsText] = useState('Tax ID: 94-382910, Business License #SF-2026-8819');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get('/auth/me');
      if (res.data.success) {
        setCompany(res.data.user.company);
      }
    } catch (e) {
      console.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await api.post('/company/verify', { verificationDocs: docsText });
      if (res.data.success) {
        setSuccessMsg('Company verified successfully ✓');
        fetchProfile();
      }
    } catch (e) {
      alert('Verification submission failed');
    } finally {
      setSubmitting(false);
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
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> COMPANY VERIFICATION ENGINE
        </div>
        <h1 className="text-3xl font-extrabold text-white">Company Identity & Trust Verification</h1>
        <p className="text-sm text-slate-400">Verified companies display a Trust Badge on job postings, candidate search results, and public profiles.</p>
      </div>

      {/* VERIFICATION BADGE STATUS BANNER */}
      <div className={`p-6 rounded-2xl border flex items-center justify-between ${
        company?.verificationStatus === 'VERIFIED'
          ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
          : 'bg-amber-950/80 border-amber-500/50 text-amber-300'
      }`}>
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-bold text-lg">
            <ShieldCheck className="w-6 h-6" />
            <span>Verification Status: {company?.verificationStatus || 'UNDER_REVIEW'}</span>
          </div>
          <p className="text-xs text-slate-200">
            {company?.verificationStatus === 'VERIFIED'
              ? 'Your company profile is fully verified. Candidates will see your Verified Recruiter badge on all postings.'
              : 'Verification documents submitted. Automated review in progress.'}
          </p>
        </div>
        
        {company?.verificationStatus === 'VERIFIED' && (
          <span className="px-4 py-2 bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-600/30">
            ✓ Verified Company
          </span>
        )}
      </div>

      {/* DOCUMENT SUBMISSION FORM */}
      <div className="glass-panel p-8 rounded-2xl border border-cyan-500/30 space-y-6">
        <h3 className="text-lg font-bold text-white">Business Verification Details</h3>

        {successMsg && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Tax ID / Business Registration Document Details</label>
            <textarea
              rows={4}
              value={docsText}
              onChange={e => setDocsText(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500"
              placeholder="Paste Tax Registration Number, Corporate Filing ID, or Registration URL..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-cyan-600/30 flex items-center gap-2 disabled:opacity-50"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Re-verify Business Identity'}
          </button>
        </form>
      </div>

    </div>
  );
};
