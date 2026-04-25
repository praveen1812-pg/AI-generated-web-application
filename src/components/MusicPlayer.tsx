import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'VOID_PROTOCOL.EXE',
    artist: 'NEON_ARCHITECT',
    url: '#',
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=300&h=300&fit=crop'
  },
  {
    id: '2',
    title: 'SYNTH_REPLICA.SYS',
    artist: 'GLITCH_GHOST',
    url: '#',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=300&fit=crop'
  },
  {
    id: '3',
    title: 'CYBER_DRIFT.LOG',
    artist: 'BINARY_BARD',
    url: '#',
    coverUrl: 'https://images.unsplash.com/photo-1633545505436-932c0f64f331?w=300&h=300&fit=crop'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress((p) => (p >= 100 ? 0 : p + 0.5));
      }, 200);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="h-24 border-t border-zinc-800/50 bg-black/60 backdrop-blur-xl flex items-center px-8 w-full">
      {/* Current Track Info */}
      <div className="w-1/4 flex items-center gap-4">
        <div className="w-14 h-14 bg-cyan-900/20 border border-cyan-500/30 rounded-xl overflow-hidden relative group">
          <img 
            src={currentTrack.coverUrl} 
            alt="cover" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isPlaying ? 'opacity-60' : 'opacity-40'}`} 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-600/20 to-purple-400/20" />
          <div className="absolute inset-0 flex items-center justify-center">
            {isPlaying && (
                <div className="w-6 h-6 border-2 border-white/50 rounded-full animate-ping" />
            )}
            <Music size={20} className={`text-white/30 transition-transform ${isPlaying ? 'scale-110' : 'scale-100'}`} />
          </div>
        </div>
        <div className="overflow-hidden">
          <p className="font-bold text-sm tracking-tight text-white truncate">{currentTrack.title}</p>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-8">
          <button onClick={handlePrev} className="text-zinc-500 hover:text-white transition-colors">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} className="ml-1" fill="currentColor" />}
          </button>
          <button onClick={handleNext} className="text-zinc-500 hover:text-white transition-colors">
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>

        <div className="w-full max-w-md flex items-center gap-3">
          <span className="text-[10px] font-mono text-zinc-500 w-8 text-right">
            {Math.floor((progress * 2.25) / 60)}:{(Math.floor(progress * 2.25) % 60).toString().padStart(2, '0')}
          </span>
          <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_#22d3ee]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-zinc-500 w-8">3:45</span>
        </div>
      </div>

      {/* Auxiliary Controls */}
      <div className="w-1/4 flex justify-end items-center gap-4 text-zinc-400">
        <div className="hidden md:flex flex-col items-end mr-4">
            <span className="text-[8px] uppercase tracking-[0.2em] text-cyan-400/50 mb-1">Frequency Sync</span>
            <div className="flex gap-0.5 h-3 items-end">
                {[...Array(8)].map((_, i) => (
                    <motion.div 
                        key={i}
                        animate={isPlaying ? { height: [2, 12, 4, 10, 6, 14][Math.floor(Math.random() * 6)] } : { height: 2 }}
                        transition={{ repeat: Infinity, duration: 0.2, delay: i * 0.05 }}
                        className="w-0.5 bg-cyan-400/50"
                    />
                ))}
            </div>
        </div>
        <Volume2 size={18} className="hover:text-white transition-colors cursor-pointer" />
        <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <div className="w-[70%] h-full bg-zinc-400"></div>
        </div>
      </div>
    </div>
  );
}
