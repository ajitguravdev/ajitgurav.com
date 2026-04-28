import React from 'react'
import { ArrowRight, Mail, Hammer, Layout, ArrowUpRight, Cpu, Smartphone } from 'lucide-react';


const page = () => {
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
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        html { scrollbar-gutter: stable; }
      `}} />

      {/* Ambient Background Lighting */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[30%] h-[40%] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none -z-10"></div>

      <main className="max-w-[1200px] mx-auto px-4 py-12 md:p-12 lg:p-20 min-h-screen flex items-center justify-center">
          
          {/* Bento Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-fade-in">
              
              {/* 1. Hero Section (Spans 2 columns, 2 rows on desktop) */}
              <div className="col-span-1 md:col-span-2 md:row-span-2 p-8 md:p-12 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-xl relative overflow-hidden group hover:border-white/10 hover:bg-slate-900/70 transition-all duration-500 flex flex-col justify-center">
                  {/* Hover Glow */}
                  <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                  
                  <div className="relative z-10">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 text-xs font-mono w-fit mb-8 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                          Available for new opportunities
                      </div>

                      <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
                          Ajit Gurav
                      </h1>
                      <h2 className="text-xl md:text-2xl text-slate-400 font-light mb-10 max-w-lg leading-relaxed">
                          Full-Stack Developer <span className="text-slate-600 font-medium px-1">&</span> Technical Educator
                      </h2>

                      <div className="flex flex-wrap gap-4 mt-auto">
                          <a href="#projects" className="px-7 py-3.5 rounded-full bg-white text-slate-950 font-semibold hover:bg-slate-200 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-white/10">
                              View Projects
                              <ArrowRight className="w-4 h-4" />
                          </a>
                          <a href="#contact" className="px-7 py-3.5 rounded-full bg-transparent border border-white/10 text-white font-medium hover:bg-white/5 hover:border-white/20 transition-all flex items-center gap-2 group/btn">
                              Contact
                              <Mail className="w-4 h-4 text-slate-400 group-hover/btn:text-white transition-colors" />
                          </a>
                      </div>
                  </div>
              </div>

              {/* 2. Currently Building Highlight (Spans 1 column, 2 rows) */}
              <div className="col-span-1 md:col-span-1 md:row-span-2 p-8 rounded-[2.5rem] bg-gradient-to-br from-slate-900/80 to-slate-950 border border-white/5 backdrop-blur-xl relative overflow-hidden group hover:border-yellow-500/30 transition-all duration-500 flex flex-col shadow-2xl shadow-black/50">
                  <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                      <div className="flex items-center gap-3 mb-8">
                          <div className="p-2.5 rounded-xl bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                              <Hammer className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-xs text-slate-400 tracking-wider uppercase">Currently Building</span>
                      </div>

                      <div className="mt-auto mb-6">
                          <h3 className="text-3xl font-bold text-white tracking-tight mb-3">
                              AJ<span className="text-yellow-400 font-mono text-2xl tracking-normal">&lt;dev&gt;</span>IT
                          </h3>
                          <p className="text-slate-400 leading-relaxed text-sm">
                              An interactive learning platform decoding JavaScript internals, V8 Engine, and Async Execution.
                          </p>
                      </div>

                      {/* Decorative Code Terminal */}
                      <div className="mt-2 rounded-2xl border border-white/5 bg-slate-950 p-5 font-mono text-xs text-slate-500 relative group-hover:border-yellow-500/20 transition-colors">
                          <div className="absolute top-0 left-5 w-px h-full bg-gradient-to-b from-yellow-500/20 to-transparent"></div>
                          <div className="flex items-center gap-1.5 mb-3">
                              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                              <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                          </div>
                          <p><span className="text-cyan-400">const</span> <span className="text-blue-400">engine</span> = <span className="text-yellow-200">new</span> <span className="text-green-300">V8</span>();</p>
                          <p className="mt-2 text-slate-600">/* Compiling concepts... */</p>
                          <p className="mt-2"><span className="text-blue-400">engine</span>.<span className="text-yellow-200">decode</span>(<span className="text-orange-300">'Async'</span>);</p>
                          <div className="mt-4 flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-ping"></div>
                              <span className="text-yellow-400/80">Executing Event Loop</span>
                          </div>
                      </div>
                  </div>
              </div>

              {/* 3. Projects Section (Spans 2 columns, 1 row) */}
              <div className="col-span-1 md:col-span-2 md:row-span-1 p-8 md:p-10 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-xl relative overflow-hidden group hover:border-cyan-500/30 transition-all duration-500 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                  
                  {/* Background decorative icon */}
                  <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-10 group-hover:scale-110 transition-all duration-700 pointer-events-none">
                      <Smartphone className="w-64 h-64 text-cyan-400" />
                  </div>

                  <div className="relative z-10 flex-1">
                      <div className="flex items-center gap-3 mb-5">
                          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                              <Layout className="w-4 h-4" />
                          </div>
                          <span className="font-mono text-xs text-slate-400 tracking-wider uppercase">Featured Project</span>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-cyan-50 transition-colors">NexusERP</h3>
                      <p className="text-slate-400 max-w-md text-sm leading-relaxed">
                          A React & Tailwind based mobile application tailored for enterprise needs, featuring a meticulously crafted, thumb-zone optimized UI.
                      </p>
                  </div>
                  
                  <div className="relative z-10 md:mt-0 mt-2">
                      <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-all hover:scale-110">
                          <ArrowUpRight className="w-5 h-5" />
                      </button>
                  </div>
              </div>

              {/* 4. Skills Section (Spans 1 column, 1 row) */}
              <div className="col-span-1 md:col-span-1 md:row-span-1 p-8 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-xl group hover:border-white/10 transition-all duration-500 flex flex-col">
                  <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-xl bg-white/5 text-slate-300 border border-white/10">
                          <Cpu className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs text-slate-400 tracking-wider uppercase">Stack</span>
                  </div>

                  <div className="flex flex-wrap gap-2.5 mt-auto">
                      {/* Pill Tags */}
                      <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-slate-950/50 text-slate-300 font-mono text-xs hover:border-cyan-500/50 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all cursor-default">Next.js</span>
                      <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-slate-950/50 text-slate-300 font-mono text-xs hover:border-cyan-500/50 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all cursor-default">React</span>
                      <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-slate-950/50 text-slate-300 font-mono text-xs hover:border-yellow-500/50 hover:text-yellow-300 hover:bg-yellow-500/10 transition-all cursor-default">JavaScript</span>
                      <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-slate-950/50 text-slate-300 font-mono text-xs hover:border-cyan-500/50 hover:text-cyan-300 hover:bg-cyan-500/10 transition-all cursor-default">Tailwind CSS</span>
                      <span className="px-3.5 py-1.5 rounded-full border border-white/10 bg-slate-950/50 text-slate-300 font-mono text-xs hover:border-white/30 hover:text-white transition-all cursor-default">System Design</span>
                  </div>
              </div>

          </div>
      </main>
    </div>
  );
}

export default page
