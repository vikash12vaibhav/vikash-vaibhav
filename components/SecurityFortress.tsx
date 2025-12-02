import React, { useState } from 'react';
import { getSecurityConsultation } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';
import { ShieldAlert, Lock, Terminal, Loader2, Bug } from 'lucide-react';

const SecurityFortress: React.FC = () => {
  const [stack, setStack] = useState('');
  const [advice, setAdvice] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleConsult = async () => {
      setLoading(true);
      const result = await getSecurityConsultation(stack);
      setAdvice(result);
      setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-12">
      <div className="mb-8 flex items-center gap-4">
         <div className="p-3 bg-rose-500/10 rounded-full">
            <ShieldAlert className="w-8 h-8 text-rose-400" />
         </div>
         <div>
            <h2 className="text-2xl font-bold text-white">Security Fortress</h2>
            <p className="text-slate-400">Hire ethical hackers to breach your systems before the bad guys do.</p>
         </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <label className="block text-sm font-medium text-rose-300 mb-2">Tech Stack / Infrastructure</label>
                <textarea 
                    className="w-full h-32 bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-white focus:ring-2 focus:ring-rose-500 outline-none resize-none"
                    placeholder="e.g. Node.js backend, AWS S3 buckets, React frontend, Firebase Auth..."
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                />
                <button 
                    onClick={handleConsult}
                    disabled={loading || !stack}
                    className="mt-4 w-full bg-rose-600 hover:bg-rose-500 text-white py-2 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin w-4 h-4"/> : <Terminal className="w-4 h-4" />}
                    Analyze Vulnerabilities
                </button>
            </div>
            
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Bug className="w-4 h-4 text-rose-400"/> Bounty Programs
                </h4>
                <p className="text-sm text-slate-400 mb-4">
                    Don't rely on one hacker. Launch a Bug Bounty program on these trusted platforms:
                </p>
                <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span> HackerOne
                    </li>
                    <li className="flex items-center gap-2 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span> Bugcrowd
                    </li>
                    <li className="flex items-center gap-2 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span> Synack
                    </li>
                </ul>
            </div>
        </div>

        <div className="md:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-8 min-h-[400px]">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
                <Lock className="w-5 h-5 text-rose-400" />
                <h3 className="text-lg font-semibold text-white">Forensic & Penetration Report</h3>
            </div>
            
            {loading ? (
                <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                    <div className="h-32 bg-slate-800 rounded w-full"></div>
                </div>
            ) : advice ? (
                <MarkdownRenderer content={advice} />
            ) : (
                <div className="text-center py-20 text-slate-500">
                    <ShieldAlert className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>Enter your tech stack to identify potential breaches and find the right experts.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default SecurityFortress;
