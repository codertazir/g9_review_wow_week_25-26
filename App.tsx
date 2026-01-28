
import React, { useState } from 'react';
import { 
  Star, 
  ClipboardList, 
  Lightbulb, 
  Search, 
  ArrowRight 
} from 'lucide-react';
import { REVIEWS, IDEAS } from './constants';

// Simple Animation Wrapper for initial mount
const FadeIn: React.FC<{ children: React.ReactNode; delay?: string; duration?: string }> = ({ 
  children, 
  delay = '0ms', 
  duration = 'duration-1000' 
}) => (
  <div 
    className={`animate-in fade-in slide-in-from-bottom-6 ${duration} fill-mode-both`} 
    style={{ animationDelay: delay }}
  >
    {children}
  </div>
);

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'reviews' | 'ideas'>('reviews');
  const [renderedTab, setRenderedTab] = useState<'reviews' | 'ideas'>('reviews');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // High-fidelity Tab Switching: Slower, more graceful movement and blur
  const handleTabChange = (newTab: 'reviews' | 'ideas') => {
    if (newTab === activeTab) return;
    
    // 1. Initiate immediate UI state for the selector pill
    setActiveTab(newTab);
    
    // 2. Begin the deep blur and fade transition
    setIsTransitioning(true);
    
    // 3. Swap the rendered content precisely in the middle of the slowed transition
    setTimeout(() => {
      setRenderedTab(newTab);
      
      // 4. Smoothly resolve the new content
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 400); 
  };

  const filteredIdeas = IDEAS.filter(idea => 
    idea.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col items-center overflow-x-hidden">
      
      {/* Title Page (Hero Section) */}
      <header className="w-full h-screen flex flex-col justify-center items-center px-4 relative bg-white border-b border-slate-50">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          {/* Lighter Yellow Glow: switched to #facc15 (yellow-400) */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#facc15_0%,transparent_50%)]"></div>
        </div>
        
        <FadeIn>
          <div className="flex flex-col items-center text-center">
            <span className="mb-6 px-4 py-1.5 bg-yellow-50 text-yellow-600 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
              ISG Jubail • Grade 9
            </span>
            <h1 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter text-slate-900 uppercase">
              <span className="text-yellow-400">Wow</span> Week
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl font-light leading-relaxed mb-12">
              A curated collection of student perspectives, critical feedback, and innovative proposals from Grade 9.
            </p>
            <button 
              onClick={() => document.getElementById('content-start')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-2 bg-yellow-400 text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-yellow-500 transition-all shadow-lg shadow-yellow-100/50"
            >
              Explore Activities
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </FadeIn>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-300">
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll to begin</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-yellow-400 to-transparent"></div>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="content-start" className="w-full max-w-7xl px-6 py-24">
        
        {/* Navigation Tabs - Professional Slow-Mo Indicator */}
        <div className="flex flex-col items-center mb-16">
          <div className="relative bg-slate-50 p-1.5 rounded-full flex gap-1 border border-slate-100 shadow-sm overflow-hidden min-w-[320px] md:min-w-[480px]">
            {/* Sliding Pill Background */}
            <div 
              className="absolute top-1.5 h-[calc(100%-12px)] bg-white rounded-full shadow-sm border border-slate-200 transition-all duration-700 cubic-bezier(0.4, 0, 0.2, 1)"
              style={{ 
                width: 'calc(50% - 6px)',
                left: activeTab === 'reviews' ? '6px' : 'calc(50% + 2px)'
              }}
            />
            
            <button 
              onClick={() => handleTabChange('reviews')}
              className={`relative z-10 flex-1 px-4 md:px-10 py-4 rounded-full text-sm font-bold transition-colors duration-700 ease-in-out flex items-center justify-center gap-2 ${
                activeTab === 'reviews' ? 'text-yellow-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              Activity Reviews
            </button>
            <button 
              onClick={() => handleTabChange('ideas')}
              className={`relative z-10 flex-1 px-4 md:px-10 py-4 rounded-full text-sm font-bold transition-colors duration-700 ease-in-out flex items-center justify-center gap-2 ${
                activeTab === 'ideas' ? 'text-yellow-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              100 Activity Ideas
            </button>
          </div>
        </div>

        {/* Deep Blur Transition Content Area */}
        <div 
          className={`transition-all duration-700 ease-in-out transform ${
            isTransitioning 
              ? 'blur-[64px] opacity-0 scale-[0.97]' 
              : 'blur-0 opacity-100 scale-100'
          }`}
        >
          {/* Context Banner Section */}
          <div className="mb-12 bg-white border border-black rounded-[2.5rem] p-8 md:p-12 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.03)]">
            <div className={`max-w-4xl mx-auto ${renderedTab === 'reviews' ? 'text-center' : 'text-left'}`}>
              {renderedTab === 'reviews' ? (
                <p className="text-black text-lg md:text-xl font-medium leading-relaxed">
                  Here are reviews of every activity Grade 9 participated in during ISG Jubail WOW Week 2025/26, written from the perspective of Grade 9 students.
                </p>
              ) : (
                <div className="space-y-6">
                  <p className="text-black text-lg md:text-xl font-medium leading-relaxed">
                    Here’s a list of 100 activity ideas for WOW Week. Most of these activities will require transportation, so I recommend discussing with the district the possibility of increasing the transportation budget for ISG Jubail. The official description of WOW Week is to ‘extend learning beyond the classroom,’ and off-campus activities are a perfect example of this. And let’s be honest, field trips add a lot more fun to the activities than doing the same thing on campus. Overall, incorporating off-campus experiences will make WOW Week more engaging, memorable, and impactful for students.
                  </p>
                  <div className="w-full h-[1px] bg-slate-200"></div>
                  <p className="text-yellow-600 text-sm font-black uppercase tracking-widest">
                    Activities highlighted in bold are particularly recommended.
                  </p>
                </div>
              )}
            </div>
          </div>

          {renderedTab === 'reviews' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {REVIEWS.map((review, i) => (
                <FadeIn key={review.id} delay={`${i * 50}ms`} duration="duration-700">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] hover:shadow-[0_30px_60px_-15px_rgba(250,204,21,0.12)] hover:scale-[1.03] hover:-translate-y-2 transition-all duration-500 h-full flex flex-col group cursor-default">
                    <div className="flex justify-between items-start mb-8">
                      <span className="px-4 py-2 bg-yellow-50 text-yellow-600 text-sm font-black rounded-full uppercase tracking-widest flex items-center">
                        {review.category}
                      </span>
                      <div className="flex items-center gap-2 bg-slate-50 text-slate-800 px-4 py-2 rounded-full text-sm font-black">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {review.rating}/10
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-extrabold text-slate-900 mb-4 leading-tight group-hover:text-yellow-600 transition-colors">
                      {review.title}
                    </h3>
                    
                    <p className="text-slate-500 text-sm leading-[1.8] flex-grow font-medium">
                      {review.content}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[3rem] p-10 md:p-16 border border-slate-100 shadow-[0_4px_30px_-10px_rgba(0,0,0,0.05)]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                <div>
                  <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">100 Activity Ideas</h2>
                  <p className="text-slate-500 font-medium max-w-md">One hundred curated opportunities to expand and improve ISG Jubail's WOW Week.</p>
                </div>
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search for activities..." 
                    className="bg-slate-50 border border-slate-100 rounded-full py-4 pl-12 pr-6 text-sm w-full focus:outline-none focus:ring-4 focus:ring-yellow-400/5 focus:border-yellow-100 transition-all font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-6">
                {filteredIdeas.map((idea) => (
                  <div key={idea.id} className="flex items-center gap-4 py-3 group border-b border-slate-50 hover:border-yellow-100 hover:scale-[1.02] hover:px-2 transition-all duration-300 cursor-default">
                    <span className="text-xs font-black text-yellow-400/50 w-8 tabular-nums">{idea.id}</span>
                    <span className={`text-sm tracking-tight transition-colors duration-300 group-hover:text-yellow-600 text-black ${idea.recommended ? 'font-extrabold' : 'font-medium'}`}>
                      {idea.name}
                    </span>
                  </div>
                ))}
              </div>
              
              {filteredIdeas.length === 0 && (
                <div className="text-center py-24 bg-slate-50/50 rounded-[2rem] border-2 border-dashed border-slate-100">
                  <p className="text-slate-400 font-bold italic">No matching initiatives found.</p>
                </div>
              )}
            </div>
          )}
        </div>

      </main>

      <footer className="w-full py-16 bg-white border-t border-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10 text-center md:text-left">
          <div>
            <div className="text-2xl font-black text-slate-900 mb-2 uppercase"><span className="text-yellow-400">Wow</span> Week</div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Grade 9 Review • ISG Jubail 25/26</p>
          </div>
          <div className="flex flex-col items-center md:items-end text-[10px] font-black text-slate-400 uppercase tracking-widest gap-2">
            <span>© All rights reserved 2026</span>
            <span className="opacity-80">Created by <span className="text-yellow-400">Muntazir</span></span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
