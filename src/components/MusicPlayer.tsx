import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

const TRACKS = [
  { title: "Synthetic Dawn", artist: "AI Gen - Model Alpha", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
  { title: "Neon Grid Runner", artist: "AI Gen - Model Beta", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
  { title: "Cybernetic Pulse", artist: "AI Gen - Model Gamma", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" },
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
        audioRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => {
        console.error("Autoplay prevented", e);
        setIsPlaying(false);
      });
    }
  }, [currentTrack]);

  return (
    <div id="music-player" className="flex flex-col md:flex-row md:items-center gap-6 px-[30px] py-[15px] bg-[rgba(10,10,20,0.8)] backdrop-blur-[10px] rounded-[16px] border border-[rgba(0,243,255,0.2)] w-full mx-auto transition-all font-sleek max-w-[1024px]">
      <audio id="audio-element" ref={audioRef} src={TRACKS[currentTrack].url} onEnded={nextTrack} />
      
      <div id="music-controls" className="flex items-center gap-[20px] md:mr-[40px]">
        <button id="prev-track-btn" onClick={prevTrack} className="bg-transparent border-none text-white opacity-80 cursor-pointer hover:opacity-100 transition-opacity p-2 min-w-[44px] min-h-[44px] flex items-center justify-center">
          <SkipBack className="w-5 h-5 fill-current" />
        </button>
        <button id="play-pause-btn" onClick={togglePlay} className="w-[50px] h-[50px] rounded-full bg-[#00f3ff] text-black flex justify-center items-center shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:scale-105 transition-transform border-none cursor-pointer min-w-[50px] min-h-[50px]">
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
        </button>
        <button id="next-track-btn" onClick={nextTrack} className="bg-transparent border-none text-white opacity-80 cursor-pointer hover:opacity-100 transition-opacity p-2 min-w-[44px] min-h-[44px] flex items-center justify-center">
          <SkipForward className="w-5 h-5 fill-current" />
        </button>
        <div className="w-[1px] h-6 bg-[#1a1a2e] mx-2"></div>
        <button id="mute-btn" onClick={toggleMute} className="bg-transparent border-none text-white opacity-80 cursor-pointer hover:opacity-100 transition-opacity p-2 min-w-[44px] min-h-[44px] flex items-center justify-center">
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      <div id="music-info" className="flex-1 flex flex-col gap-2 min-w-0">
        <div id="track-details" className="flex justify-between items-center text-[11px] text-[#555]">
            <span id="track-title-artist" className="truncate pr-4">{TRACKS[currentTrack].title} - {TRACKS[currentTrack].artist}</span>
            <span id="track-status" className="shrink-0">{isPlaying ? 'PLAYING' : 'PAUSED'}</span>
        </div>
        <div id="progress-bar-container" className="h-[4px] bg-[#1a1a2e] rounded-[2px] relative overflow-hidden">
            <div id="progress-bar-fill" className={`absolute left-0 top-0 h-full w-[45%] bg-[linear-gradient(90deg,#00f3ff,#ff00ff)] transition-all ${isPlaying ? 'opacity-100 animate-[pulse_2s_infinite]' : 'opacity-70'}`}></div>
        </div>
      </div>
{/* 
      Optional visualizer from Sleek Interface template could go here 
      <div className="hidden md:flex items-end gap-[3px] h-[40px] ml-[40px]">
         <div className="w-[4px] bg-[#00f3ff] rounded-[2px] opacity-50 h-[15px]"></div>
      </div>
*/}
    </div>
  );
}
