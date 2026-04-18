import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div id="app-root" className="min-h-screen relative flex flex-col p-5 bg-[#050508] text-[#e0e0ff] font-sleek box-border">
      
      {/* Background Decorative Elements */}
      <div id="decorative-bg" className="absolute inset-0 overflow-hidden pointer-events-none z-0">
         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="relative z-10 flex-1 flex flex-col w-full max-w-[1024px] mx-auto gap-5 pb-24">
        <header id="app-header" className="w-full flex justify-between items-center border-b border-[#1a1a2e] pb-2.5 h-[80px]">
           <h1 id="app-title" className="text-[24px] font-[900] tracking-[4px] uppercase text-[#00f3ff] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
             NEON SNAKE
           </h1>
        </header>
        
        <p id="app-subtitle" className="font-mono text-[#555] tracking-[2px] text-[12px] uppercase text-center w-full">SOUNDTRACK ENABLED. ESCAPE THE GRID.</p>

        <div id="game-wrapper" className="w-full flex-1 flex items-center justify-center">
           <SnakeGame />
        </div>
      </main>

      {/* Music Player Fixed at Bottom */}
      <div id="music-player-container" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[1024px] max-w-[calc(100%-40px)]">
        <MusicPlayer />
      </div>
    </div>
  );
}
