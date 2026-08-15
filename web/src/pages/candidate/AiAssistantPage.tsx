import React, { useState } from 'react';
import { api } from '../../services/api';
import { Sparkles, Send, User, Bot, Loader2 } from 'lucide-react';

export const AiAssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: "Hello! I am Career AI, your personalized career coach. I analyze your real-time resume score, active skills, and job compatibility. What would you like guidance on today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sampleQuestions = [
    "Why is my resume score low?",
    "What skills should I learn for Full Stack roles?",
    "Why am I not matching jobs at 90%?",
    "How can I improve my project bullet points?"
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    if (!queryText) setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/assistant', { query: textToSend });
      if (res.data.success) {
        setMessages(prev => [...prev, { sender: 'ai', text: res.data.reply }]);
      }
    } catch (e) {
      setMessages(prev => [...prev, { sender: 'ai', text: "I'm having trouble connecting to the AI engine right now. Please try again shortly." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      <div className="space-y-2 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> CAREER AI CHATBOT ASSISTANT
        </div>
        <h1 className="text-3xl font-extrabold text-white">Ask Career AI Anything</h1>
        <p className="text-sm text-slate-400">Context-aware advice utilizing your active resume score, missing skills, and target career path.</p>
      </div>

      {/* QUICK SUGGESTIONS */}
      <div className="flex flex-wrap gap-2 justify-center">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1.5 glass-card text-xs font-medium text-slate-300 hover:text-white rounded-xl border border-slate-800 hover:border-indigo-500/40 transition-colors"
          >
            💬 {q}
          </button>
        ))}
      </div>

      {/* CHAT CONTAINER */}
      <div className="glass-panel rounded-2xl border border-indigo-500/30 flex flex-col h-[500px]">
        
        {/* MESSAGES AREA */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar space-y-4">
          {messages.map((msg, idx) => (
            <div 
              key={idx}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                msg.sender === 'user' ? 'bg-indigo-600 text-white' : 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/30'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`p-4 rounded-2xl text-xs max-w-lg leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'glass-card text-slate-200 border border-slate-800 rounded-tl-none font-sans'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-indigo-400">
              <Loader2 className="w-4 h-4 animate-spin" /> Career AI is analyzing context...
            </div>
          )}
        </div>

        {/* INPUT FORM */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }} 
          className="p-4 border-t border-slate-800 flex gap-2"
        >
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask Career AI a question about your resume, skills, or job matches..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
