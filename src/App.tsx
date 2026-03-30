import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-glitch flex flex-col items-center justify-center p-4 font-digital selection:bg-magenta-glitch selection:text-black relative">
      <div className="static-noise"></div>
      
      <header className="z-10 mb-12 text-center flex flex-col items-center screen-tear">
        <h1 className="text-4xl md:text-6xl font-pixel text-magenta-glitch uppercase tracking-tighter mb-4 glitch" data-text="SYS.OP.TERMINAL">
          SYS.OP.TERMINAL
        </h1>
        <div className="bg-cyan-glitch text-black px-4 py-1 font-pixel text-sm animate-pulse">
          STATUS: ONLINE // DIRECTIVE: EXECUTE
        </div>
      </header>

      <div className="z-10 flex flex-col lg:flex-row gap-8 w-full max-w-6xl items-center lg:items-start justify-center">
        <div className="flex-1 w-full max-w-md border-4 border-cyan-glitch p-1 bg-black shadow-[8px_8px_0px_var(--color-magenta-glitch)]">
          <MusicPlayer />
        </div>
        
        <div className="flex-none border-4 border-magenta-glitch p-1 bg-black shadow-[-8px_8px_0px_var(--color-cyan-glitch)]">
          <SnakeGame />
        </div>
      </div>
    </div>
  );
}
