import { useState, useRef, useEffect } from 'react';
import { Music, Pause, Play, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Using a royalty-free romantic piano track URL
  const audioUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"; 

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error("Audio playback failed:", err);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed bottom-6 left-6 z-50"
    >
      <audio ref={audioRef} src={audioUrl} loop />
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="group relative flex items-center justify-center w-14 h-14 bg-white/90 backdrop-blur shadow-xl rounded-full border border-pink-100 hover:scale-110 transition-transform"
      >
        <motion.div
          animate={isPlaying ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-rose-500" />
          ) : (
            <Play className="w-6 h-6 text-rose-500 ml-1" />
          )}
        </motion.div>
        
        {/* Tooltip */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-rose-600 text-white text-xs py-1 px-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
          {isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى الرومانسية'}
        </div>
      </button>

      {isPlaying && (
        <div className="absolute left-16 bottom-4 flex gap-1 items-end h-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              animate={{ height: [8, 16, 12, 24, 10] }}
              transition={{ repeat: Infinity, duration: 0.5 + i * 0.1, ease: "easeInOut" }}
              className="w-1 bg-rose-400 rounded-full"
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
