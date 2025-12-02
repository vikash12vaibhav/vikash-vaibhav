import React, { useEffect, useState } from 'react';
import { UserIdea } from '../types';
import { findStudentTalent } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';
import { GraduationCap, Users, ExternalLink, Loader2 } from 'lucide-react';

interface TalentConnectProps {
  idea: UserIdea;
}

const TalentConnect: React.FC<TalentConnectProps> = ({ idea }) => {
  const [strategy, setStrategy] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTalent = async () => {
      setLoading(true);
      const result = await findStudentTalent(idea.description || 'Tech Startup');
      setStrategy(result);
      setLoading(false);
    };
    fetchTalent();
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8 flex items-center gap-4">
         <div className="p-3 bg-blue-500/10 rounded-full">
            <GraduationCap className="w-8 h-8 text-blue-400" />
         </div>
         <div>
            <h2 className="text-2xl font-bold text-white">Student Talent Connector</h2>
            <p className="text-slate-400">Find hungry students looking for experience in exchange for equity or internship credit.</p>
         </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-8 shadow-xl">
             <h3 className="text-lg font-semibold text-white mb-4">Hiring Strategy & Roles</h3>
             {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                </div>
             ) : (
                <MarkdownRenderer content={strategy} />
             )}
        </div>

        <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-900/50 to-slate-900 p-6 rounded-xl border border-blue-500/30">
                <Users className="w-8 h-8 text-blue-300 mb-3" />
                <h4 className="font-bold text-white mb-2">Connect Now</h4>
                <p className="text-sm text-slate-300 mb-4">
                    Top universities have student portals. Here are simulated links to direct talent pools.
                </p>
                <div className="space-y-2">
                    <a href="#" className="block w-full py-2 px-4 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-blue-200 transition flex items-center justify-between group">
                        <span>Handshake (University)</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    </a>
                    <a href="#" className="block w-full py-2 px-4 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-blue-200 transition flex items-center justify-between group">
                        <span>AngelList Talent</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    </a>
                    <a href="#" className="block w-full py-2 px-4 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-blue-200 transition flex items-center justify-between group">
                        <span>LinkedIn Students</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                    </a>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TalentConnect;
