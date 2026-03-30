import React, { useState, useRef, useEffect } from 'react';

const PLAYLIST = [
  { id: 1, title: "DATA_STREAM_01", artist: "UNIT_ALPHA", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: "6:12" },
  { id: 2, title: "CORRUPTION_DETECTED", artist: "UNIT_BETA", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: "7:05" },
  { id: 3, title: "VOID_ECHO", artist: "UNIT_GAMMA", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: "5:44" }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.log("AUDIO_ERR:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => { setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length); setProgress(0); };
  const prevTrack = () => { setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length); setProgress(0); };
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) setProgress((current / duration) * 100);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="bg-black p-6 relative">
      <div className="absolute top-0 left-0 bg-cyan-glitch text-black px-2 py-1 font-pixel text-[10px]">MODULE: AUDIO_STREAM</div>
      
      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={handleTimeUpdate} onEnded={nextTrack} />
      
      <div className="mt-8 mb-6 border-2 border-magenta-glitch p-4 screen-tear">
        <div className="text-magenta-glitch font-pixel text-[10px] mb-2">CURRENT_PROCESS</div>
        <h2 className="text-3xl text-cyan-glitch font-bold truncate glitch" data-text={currentTrack.title}>{currentTrack.title}</h2>
        <p className="text-xl text-white truncate">SRC: {currentTrack.artist}</p>
      </div>

      <div className="h-4 border border-cyan-glitch mb-6 cursor-pointer relative bg-black" onClick={handleProgressClick}>
        <div className="absolute top-0 left-0 h-full bg-magenta-glitch transition-all duration-100 ease-linear" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="flex items-center justify-between border-y-2 border-cyan-glitch py-4 mb-6">
        <button onClick={toggleMute} className="text-xl hover:bg-cyan-glitch hover:text-black px-2">
          {isMuted ? '[ MUTED ]' : '[ VOL_ON ]'}
        </button>

        <div className="flex items-center gap-4 font-pixel text-sm">
          <button onClick={prevTrack} className="hover:bg-magenta-glitch hover:text-black px-2 py-1">{'<<'}</button>
          <button onClick={togglePlay} className="bg-cyan-glitch text-black px-4 py-2 hover:bg-magenta-glitch transition-colors">
            {isPlaying ? 'HALT' : 'EXECUTE'}
          </button>
          <button onClick={nextTrack} className="hover:bg-magenta-glitch hover:text-black px-2 py-1">{'>>'}</button>
        </div>
      </div>

      <div>
        <h3 className="text-magenta-glitch font-pixel text-[10px] mb-4">INDEXED_FILES</h3>
        <div className="space-y-0">
          {PLAYLIST.map((track, index) => (
            <div 
              key={track.id}
              onClick={() => { setCurrentTrackIndex(index); setIsPlaying(true); }}
              className={`flex items-center justify-between p-2 cursor-pointer border-l-4 ${
                index === currentTrackIndex ? 'border-magenta-glitch bg-cyan-glitch/10 text-magenta-glitch' : 'border-transparent hover:border-cyan-glitch hover:bg-cyan-glitch/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="font-pixel text-[10px]">0{index + 1}</span>
                <span className="text-xl">{track.title}</span>
              </div>
              <span className="text-lg">{track.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
