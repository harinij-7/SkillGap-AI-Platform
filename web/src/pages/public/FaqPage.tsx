import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: "Is the AI match score random?", a: "No! Scores are calculated using a 100% transparent weighted algorithm: 40% Technical Skills, 20% Experience, 15% Education, 10% Resume Quality, 10% Projects, and 5% Certifications." },
    { q: "Can recruiters view my missing skills?", a: "Recruiters see overall match scores, matched skills, and candidate strengths to ensure fair matching." },
    { q: "How does the 30-Day Growth Roadmap work?", a: "When you detect skill gaps for a target role or receive rejection feedback, the AI generates a custom 4-week learning checklist with recommended resources." },
    { q: "How do companies get verified?", a: "Recruiters submit official business tax registration documents. Once approved, a Verified Badge appears on all company postings." }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h1>
        <p className="text-xs text-slate-400">Everything you need to know about SkillGap AI</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-card rounded-2xl border border-slate-800 overflow-hidden">
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="w-full p-5 text-left font-bold text-sm text-white flex justify-between items-center"
            >
              <span>{faq.q}</span>
              {openIdx === i ? <ChevronUp className="w-4 h-4 text-indigo-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>
            {openIdx === i && (
              <div className="p-5 pt-0 text-xs text-slate-300 border-t border-slate-800/80 leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
