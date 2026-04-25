/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Zap, Activity, Info, Headphones, Zap as Bolt } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [globalScore, setGlobalScore] = useState(0);

  return (
    <div className="relative min-h-screen bg-void flex flex-col selection:bg-cyan-400/30 font-sans overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="ambient-glow-cyan top-[-10%] left-[-10%]" />
      <div className="ambient-glow-purple bottom-[-10%] right-[-10%]" />
      <div className="noise" />

      {/* Top Navigation Bar */}
      <header className="h-16 border-b border-zinc-800/50 bg-black/40 backdrop-blur-md flex items-center justify-between px-8 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rotate-45" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase italic text-white flex items-baseline gap-1">
            Synth-Snake <span className="text-cyan-400 text-[10px] align-top font-mono tracking-normal not-italic">v2.0</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">System Status</span>
            <span className="text-xs text-green-400 font-mono flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              ONLINE // ENCRYPTED
            </span>
          </div>
          <div className="w-10 h-10 rounded-full border border-zinc-700 bg-zinc-800 p-1">
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-cyan-900 to-purple-900" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex gap-6 p-6 z-10 overflow-hidden">
        {/* Left Panel: Playlist */}
        <aside className="hidden lg:flex w-72 flex-col gap-4">
          <div className="neural-card p-4 flex-1 flex flex-col">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 mb-4 flex items-center gap-2">
              <Headphones size={12} /> Neural Playlist
            </h2>
            <div className="space-y-2 overflow-y-auto pr-1 flex-1">
              {[
                { title: 'Neon Pulse', color: 'from-cyan-600 to-blue-400', active: true, bpm: 142 },
                { title: 'Cyber Drift', color: 'from-purple-600 to-pink-400', active: false, bpm: 128 },
                { title: 'Synth Echoes', color: 'from-green-600 to-emerald-400', active: false, bpm: 110 },
              ].map((item, i) => (
                <div 
                  key={i} 
                  className={`p-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                    item.active ? 'bg-cyan-500/10 border border-cyan-500/30' : 'hover:bg-zinc-800/50 border border-transparent'
                  }`}
                >
                  <div className="w-10 h-10 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                    <div className={`w-full h-full bg-gradient-to-tr ${item.color} ${item.active ? 'opacity-80' : 'opacity-40'}`} />
                  </div>
                  <div className="overflow-hidden">
                    <p className={`text-sm font-semibold truncate ${item.active ? 'text-cyan-300' : 'text-zinc-300'}`}>{item.title}</p>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-tighter">AI-GEN // {item.bpm} BPM</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="neural-card p-4">
            <div className="flex justify-between items-end">
              <span className="text-[10px] uppercase font-bold text-zinc-500">Audio Visualizer</span>
              <div className="flex items-end gap-1 h-8">
                {[0.8, 0.4, 0.9, 0.6, 0.7].map((h, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: [`${h*100}%`, `${Math.random()*100}%`, `${h*100}%`] }}
                    transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
                    className="w-1 bg-cyan-400" 
                  />
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center: Snake Game Window */}
        <section className="flex-1 bg-black rounded-3xl border border-zinc-800 shadow-[0_0_50px_rgba(34,211,238,0.05)] relative overflow-hidden flex flex-col">
          <div className="absolute inset-0 game-grid-bg opacity-30" />
          
          <div className="flex-1 relative flex items-center justify-center p-8">
            <SnakeGame onScoreUpdate={(s) => setGlobalScore(s)} />
          </div>
        </section>

        {/* Right Panel: Controls & Info */}
        <aside className="hidden xl:flex w-64 flex-col gap-4">
          <div className="neural-card p-6">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-6 flex items-center gap-2">
              <Activity size={12} /> Controls
            </h2>
            <div className="space-y-4">
              {[
                { key: 'W', label: 'Ascend' },
                { key: 'A', label: 'Vector Left' },
                { key: 'S', label: 'Descend' },
                { key: 'D', label: 'Vector Right' },
              ].map((ctrl) => (
                <div key={ctrl.key} className="flex items-center gap-4 group">
                  <div className="w-8 h-8 flex items-center justify-center bg-zinc-800 rounded border border-zinc-700 text-xs font-bold text-zinc-300 group-hover:border-cyan-400/50 group-hover:text-cyan-400 transition-colors">
                    {ctrl.key}
                  </div>
                  <span className="text-xs text-zinc-500 uppercase tracking-widest">{ctrl.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 bg-gradient-to-b from-purple-500/10 to-transparent border border-purple-500/20 rounded-2xl p-6 flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 border border-purple-400/50 rounded-full flex items-center justify-center mb-4 relative">
              <div className="absolute inset-0 bg-purple-500 rounded-full blur-[8px] opacity-30" />
              <Bolt size={20} className="text-purple-400" />
            </div>
            <h3 className="text-sm font-bold text-purple-200 uppercase mb-2 italic tracking-tight">Rank: Cyber Ace</h3>
            <p className="text-[10px] text-zinc-500 leading-relaxed uppercase tracking-tighter">
              Eat neural pulses to increase processing speed and score multipliers.
            </p>
          </div>
        </aside>
      </main>

      {/* Bottom Music Control Bar */}
      <footer className="h-24 z-20">
        <MusicPlayer />
      </footer>
    </div>
  );
}
