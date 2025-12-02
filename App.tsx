import React, { useState } from 'react';
import { AppSection, UserIdea } from './types';
import IdeaLab from './components/IdeaLab';
import Graveyard from './components/Graveyard';
import TalentConnect from './components/TalentConnect';
import InvestorHub from './components/InvestorHub';
import SecurityFortress from './components/SecurityFortress';
import { Rocket, Skull, GraduationCap, TrendingUp, ShieldAlert, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.IDEA_LAB);
  // Store the confirmed idea globally so other sections can use it contextually
  const [activeIdea, setActiveIdea] = useState<UserIdea | null>(null);

  const handleIdeaConfirmed = (idea: UserIdea) => {
    setActiveIdea(idea);
    setCurrentSection(AppSection.GRAVEYARD); // Auto-advance to the next step
  };

  const navItems = [
    { id: AppSection.IDEA_LAB, label: 'Idea Lab', icon: Rocket },
    { id: AppSection.GRAVEYARD, label: 'Graveyard', icon: Skull },
    { id: AppSection.TALENT_POOL, label: 'Talent', icon: GraduationCap },
    { id: AppSection.INVESTOR_HUB, label: 'Investors', icon: TrendingUp },
    { id: AppSection.SECURITY_FORTRESS, label: 'Security', icon: ShieldAlert },
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#0B0F19] to-[#0B0F19]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0B0F19]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-indigo-500 fill-indigo-500" />
              <span className="font-bold text-xl tracking-tight text-white">LaunchPad<span className="text-indigo-500">AI</span></span>
            </div>
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSection(item.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                      isActive 
                        ? 'bg-indigo-600/20 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Helper (Simple) */}
      <div className="md:hidden flex overflow-x-auto p-2 space-x-2 bg-[#0B0F19] border-b border-white/5">
         {navItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs font-medium ${
                  isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 bg-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentSection === AppSection.IDEA_LAB && (
          <IdeaLab onIdeaConfirmed={handleIdeaConfirmed} />
        )}
        
        {currentSection === AppSection.GRAVEYARD && (
          activeIdea ? <Graveyard idea={activeIdea} /> : <EmptyStateRedirect targetSection="Idea Lab" onRedirect={() => setCurrentSection(AppSection.IDEA_LAB)} />
        )}

        {currentSection === AppSection.TALENT_POOL && (
          activeIdea ? <TalentConnect idea={activeIdea} /> : <EmptyStateRedirect targetSection="Idea Lab" onRedirect={() => setCurrentSection(AppSection.IDEA_LAB)} />
        )}

        {currentSection === AppSection.INVESTOR_HUB && (
          activeIdea ? <InvestorHub idea={activeIdea} /> : <EmptyStateRedirect targetSection="Idea Lab" onRedirect={() => setCurrentSection(AppSection.IDEA_LAB)} />
        )}

        {currentSection === AppSection.SECURITY_FORTRESS && (
          <SecurityFortress />
        )}
      </main>
    </div>
  );
};

// Helper for when user clicks a tab but hasn't entered an idea yet
const EmptyStateRedirect: React.FC<{ targetSection: string; onRedirect: () => void }> = ({ targetSection, onRedirect }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
    <div className="p-4 bg-indigo-500/10 rounded-full mb-6">
        <Rocket className="w-12 h-12 text-indigo-500" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">No Idea Active</h3>
    <p className="text-slate-400 max-w-md mb-8">
      We need to know what you are building before we can find dead startups, investors, or talent for it.
    </p>
    <button 
      onClick={onRedirect}
      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition"
    >
      Go to {targetSection}
    </button>
  </div>
);

export default App;
