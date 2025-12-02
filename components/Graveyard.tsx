import React, { useEffect, useState } from 'react';
    import { UserIdea } from '../types';
    import { getFailedStartups } from '../services/geminiService';
    import MarkdownRenderer from './MarkdownRenderer';
    import { Skull, AlertTriangle, RefreshCw, Loader2 } from 'lucide-react';
    
    interface GraveyardProps {
      idea: UserIdea;
    }
    
    const Graveyard: React.FC<GraveyardProps> = ({ idea }) => {
      const [content, setContent] = useState<string>('');
      const [loading, setLoading] = useState(true);
    
      useEffect(() => {
        const fetchFailures = async () => {
          setLoading(true);
          const result = await getFailedStartups(idea.industry || 'Tech');
          setContent(result);
          setLoading(false);
        };
        fetchFailures();
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);
    
      return (
        <div className="max-w-4xl mx-auto animate-fade-in">
          <div className="mb-8 flex items-center gap-4">
             <div className="p-3 bg-red-500/10 rounded-full">
                <Skull className="w-8 h-8 text-red-500" />
             </div>
             <div>
                <h2 className="text-2xl font-bold text-white">The Startup Graveyard</h2>
                <p className="text-slate-400">Learn from those who drowned so you can swim.</p>
             </div>
          </div>
    
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 shadow-xl">
             {loading ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                    <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                    <p className="text-slate-400">Digging up historical data...</p>
                </div>
             ) : (
                <div className="space-y-6">
                    <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-200 mb-6">
                        <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" />
                        <p className="text-sm">
                            <strong>Warning:</strong> The following examples highlight critical failures in market fit, funding management, or execution. Read carefully to avoid these common pitfalls.
                        </p>
                    </div>
                    <MarkdownRenderer content={content} />
                    
                    <button 
                        onClick={() => {
                            setLoading(true);
                            getFailedStartups(idea.industry).then(r => {
                                setContent(r);
                                setLoading(false);
                            });
                        }}
                        className="mt-6 flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" /> Load different examples
                    </button>
                </div>
             )}
          </div>
        </div>
      );
    };
    
    export default Graveyard;
    