import React, { useEffect, useState } from 'react';
import { UserIdea } from '../types';
import { getInvestorStrategy } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';
import { Briefcase, TrendingUp, DollarSign, Loader2 } from 'lucide-react';

interface InvestorHubProps {
  idea: UserIdea;
}

const InvestorHub: React.FC<InvestorHubProps> = ({ idea }) => {
  const [pitch, setPitch] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPitch = async () => {
      setLoading(true);
      const result = await getInvestorStrategy(idea);
      setPitch(result);
      setLoading(false);
    };
    fetchPitch();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8 flex items-center gap-4">
         <div className="p-3 bg-emerald-500/10 rounded-full">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
         </div>
         <div>
            <h2 className="text-2xl font-bold text-white">Investor Hub</h2>
            <p className="text-slate-400">Secure the capital you need to scale.</p>
         </div>
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
         <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
             <h3 className="font-semibold text-white flex items-center gap-2">
                 <DollarSign className="w-5 h-5 text-emerald-500" />
                 Generated Pitch Deck Strategy
             </h3>
         </div>
         
         <div className="p-8">
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
                </div>
            ) : (
                <div className="space-y-6">
                    <MarkdownRenderer content={pitch} />
                    
                    <div className="mt-8 p-6 bg-emerald-900/10 border border-emerald-900/30 rounded-xl">
                        <h4 className="text-lg font-bold text-emerald-400 mb-2">Ready to Pitch?</h4>
                        <p className="text-sm text-emerald-200/70 mb-4">
                            Once you have refined your pitch using the guide above, visit these platforms to meet real investors.
                        </p>
                        <div className="flex gap-4 flex-wrap">
                            <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition">
                                Apply to Y Combinator
                            </button>
                            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition">
                                Search Crunchbase
                            </button>
                            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition">
                                List on AngelList
                            </button>
                        </div>
                    </div>
                </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default InvestorHub;
