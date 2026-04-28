import { Hammer, Terminal } from 'lucide-react';

export default function Home() {
return (
    <div className="dark bg-slate-950 text-slate-200 font-sans min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-200 antialiased overflow-x-hidden">
      
      {/* Global & Custom Styles for Single-File Portability */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        .bg-grid-pattern {
            background-size: 40px 40px;
            background-image: 
                linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
            -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
        }

        @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px) scale(0.95); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in {
            animation: fadeIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        html { scrollbar-gutter: stable; }
      `}} />

      {/* Ambient Background Lighting */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[40%] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none -z-10"></div>

      {/* Centered Hero Section */}
      <main className="max-w-[1200px] mx-auto px-4 min-h-screen flex items-center justify-center">
          
          <div className="w-full max-w-4xl p-10 md:p-16 rounded-[3rem] bg-slate-900/40 border border-white/5 backdrop-blur-2xl relative overflow-hidden group hover:border-cyan-500/20 transition-all duration-700 flex flex-col items-center text-center animate-fade-in shadow-2xl shadow-black/50">
              
              {/* Hover Glow Effect */}
              <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-yellow-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-2xl pointer-events-none"></div>
              
              <div className="relative z-10 w-full flex flex-col items-center">
                  
                  {/* Status Pill */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-sm font-mono w-fit mb-10 shadow-[0_0_20px_rgba(34,211,238,0.05)]">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                      Welcome
                  </div>

                  {/* Main Greeting */}
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6">
                      Hi, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Ajit Gurav</span>,
                  </h1>
                  
                  <h2 className="text-2xl md:text-4xl text-slate-400 font-light mb-12 tracking-wide">
                      a <span className="text-slate-200 font-medium">Full-Stack Developer</span>.
                  </h2>

                  {/* Currently Building Highlight Box */}
                  <div className="mt-4 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-slate-950/80 to-slate-900/80 border border-white/5 group-hover:border-yellow-500/20 transition-all duration-500 max-w-2xl w-full shadow-inner relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"></div>
                      
                      <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-lg md:text-xl text-slate-300 leading-relaxed">
                          <div className="p-3 rounded-2xl bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 shrink-0">
                              <Terminal className="w-6 h-6" />
                          </div>
                          <p>
                              I am currently building a <br className="hidden md:block" />
                              <span className="text-yellow-400 font-mono tracking-tight font-medium">deep-dive JavaScript learning platform</span>.
                          </p>
                      </div>
                  </div>

              </div>
          </div>

      </main>
    </div>
  );
}
