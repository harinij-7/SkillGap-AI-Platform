import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { 
  TrendingUp, CheckCircle2, Circle, BookOpen, Sparkles, Loader2, Award 
} from 'lucide-react';

export const CareerRoadmapPage: React.FC = () => {
  const [roadmap, setRoadmap] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const fetchRoadmap = async () => {
    try {
      const res = await api.get('/ai/roadmap');
      if (res.data.success) {
        setRoadmap(res.data.roadmap);
      }
    } catch (e) {
      console.error('Failed to fetch career roadmap');
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (taskId: string, currentCompleted: boolean) => {
    try {
      const res = await api.patch(`/ai/roadmap/task/${taskId}`, {
        isCompleted: !currentCompleted
      });
      if (res.data.success) {
        setRoadmap((prev: any) => ({
          ...prev,
          overallProgress: res.data.overallProgress,
          tasks: prev.tasks.map((t: any) => t.id === taskId ? { ...t, isCompleted: !currentCompleted } : t)
        }));
      }
    } catch (e) {
      alert('Failed to update task');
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
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI 30-DAY GROWTH ROADMAP
        </div>
        <h1 className="text-3xl font-extrabold text-white">Personalized Career Growth Roadmap</h1>
        <p className="text-sm text-slate-400">Target Role: <strong className="text-cyan-300">{roadmap?.targetRole}</strong></p>
      </div>

      {/* OVERALL PROGRESS GAUGE */}
      <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">30-Day Completion Rate</span>
          <div className="text-4xl font-black text-cyan-400 mt-1">{roadmap?.overallProgress}%</div>
          <span className="text-xs text-slate-300">Complete tasks to level up your ATS match rate</span>
        </div>
        <div className="w-16 h-16 rounded-full bg-cyan-600/20 border-4 border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold text-lg">
          {roadmap?.overallProgress}%
        </div>
      </div>

      {/* WEEK BY WEEK ROADMAP CARDS */}
      <div className="space-y-6">
        {roadmap?.tasks?.map((task: any) => {
          let resourcesList: string[] = [];
          try {
            resourcesList = task.resources ? JSON.parse(task.resources) : [];
          } catch (e) {
            resourcesList = ['Official Documentation', 'Interactive Labs'];
          }

          return (
            <div 
              key={task.id} 
              className={`glass-card p-6 rounded-2xl border transition-all ${
                task.isCompleted ? 'border-emerald-500/40 bg-emerald-950/20' : 'border-slate-800'
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-bold rounded-lg">
                      Week {task.weekNumber}
                    </span>
                    <h3 className="text-lg font-bold text-white">{task.title}</h3>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{task.description}</p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="text-xs text-slate-400 font-medium">Recommended Resources:</span>
                    {resourcesList.map((res: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-900 border border-slate-700 text-indigo-300 rounded text-[11px]">
                        📚 {res}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => toggleTask(task.id, task.isCompleted)}
                  className={`p-3 rounded-xl flex items-center gap-2 font-bold text-xs shrink-0 transition-all ${
                    task.isCompleted 
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30' 
                      : 'glass-card text-slate-400 hover:text-white'
                  }`}
                >
                  {task.isCompleted ? <CheckCircle2 className="w-5 h-5 text-white" /> : <Circle className="w-5 h-5" />}
                  <span>{task.isCompleted ? 'Completed' : 'Mark Complete'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
