import React, { useState } from 'react';
import { UserIdea } from '../types';
import { analyzeStartupIdea } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';
import { Rocket, Sparkles, Loader2, ArrowRight } from 'lucide-react';

interface IdeaLabProps {
  onIdeaConfirmed: (idea: UserIdea) => void;
}

const IdeaLab: React.FC<IdeaLabProps> = ({ onIdeaConfirmed }) => {
  const [idea, setIdea] = useState<UserIdea>({ title: '', industry: '', description: '' });
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!idea.description || !idea.industry) return;
    setLoading(true);
    const result = await analyzeStartupIdea(idea);
    setAnalysis(result);
    setLoading(false);
  };

  const handleProceed = () => {
    onIdeaConfirmed(idea);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          Startup Idea Validator & Accelerator
        </h2>
        <p className="text-slate-400">Refine your vision. Discover growth hacks. Prepare for launch.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-indigo-500/20 backdrop-blur-sm">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            Your Concept
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Startup Name (Optional)</label>
              <input
                type="text"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                placeholder="e.g. NextGen Robotics"
                value={idea.title}
                onChange={(e) => setIdea({ ...idea, title: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Industry / Niche</label>
              <input
                type="text"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition"
                placeholder="e.g. EdTech, FinTech, AgriTech"
                value={idea.industry}
                onChange={(e) => setIdea({ ...idea, industry: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">The Pitch (Be Detailed)</label>
              <textarea
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 h-32 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
                placeholder="We are building X for Y to solve Z..."
                value={idea.description}
                onChange={(e) => setIdea({ ...idea, description: e.target.value })}
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading || !idea.description}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Rocket className="w-5 h-5" />}
              {loading ? 'Analyzing...' : 'Validate & Boost'}
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-indigo-500/20 backdrop-blur-sm min-h-[400px] flex flex-col">
          <h3 className="text-xl font-semibold mb-4 text-white">Analysis Report</h3>
          <div className="flex-grow overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
            {analysis ? (
              <MarkdownRenderer content={analysis} />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-3">
                <Rocket className="w-12 h-12 opacity-20" />
                <p>Submit your idea to receive strategic intelligence.</p>
              </div>
            )}
          </div>
          
          {analysis && (
            <div className="mt-6 pt-4 border-t border-slate-800">
               <button 
                onClick={handleProceed}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-900/20"
               >
                 I'm Convinced. Proceed to Next Steps <ArrowRight className="w-4 h-4"/>
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdeaLab;
