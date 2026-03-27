import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, Gift, Stars, Music, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { cn } from './lib/utils';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; left: string; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart-particle text-rose-300/40"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            bottom: '-50px',
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeTab, setActiveTab] = useState<'message' | 'wishes'>('message');
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleReveal = () => {
    setIsRevealed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffc0cb', '#ffffff']
    });
    
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio playback failed:", err));
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().catch(err => console.log("Manual play failed:", err));
      }
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-screen relative font-arabic bg-gradient-to-br from-rose-50 to-pink-100 selection:bg-rose-200">
      <FloatingHearts />
      
      {/* Background Music */}
      <audio 
        ref={audioRef} 
        src="https://cdn.pixabay.com/audio/2022/11/22/audio_feb6896942.mp3" 
        loop 
        preload="auto"
      />

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        {!isRevealed ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center space-y-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-8xl mb-4"
            >
              🎁
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold text-rose-800 mb-4">
              لديكِ مفاجأة خاصة!
            </h1>
            <p className="text-xl text-rose-600 mb-8 max-w-md mx-auto">
              اضغطي على الهدية لرؤية ما بداخلها...
            </p>
            <button
              onClick={handleReveal}
              className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full text-2xl font-bold shadow-lg transform transition hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto"
            >
              <Gift className="w-8 h-8" />
              افتحي المفاجأة
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl space-y-12"
          >
            {/* Music Control */}
            <div className="fixed top-4 left-4 z-50">
              <button
                onClick={toggleMute}
                className="p-3 bg-white/60 backdrop-blur-sm rounded-full text-rose-600 hover:bg-rose-100 transition-all shadow-md"
              >
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
              </button>
            </div>

            {/* Header Section */}
            <header className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="inline-block p-4 bg-white rounded-full shadow-inner mb-4"
              >
                <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-bold text-rose-900 tracking-tight">
                عيد ميلاد سعيد يا حبيبتي
              </h1>
              <p className="text-2xl text-rose-700 font-serif italic">
                إلى أغلى إنسانة في قلبي...
              </p>
            </header>

            {/* Navigation */}
            <nav className="flex justify-center gap-4 mb-8">
              {[
                { id: 'message', label: 'رسالتي لكِ', icon: Heart },
                { id: 'wishes', label: 'أمنياتي', icon: Sparkles },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300",
                    activeTab === tab.id 
                      ? "bg-rose-500 text-white shadow-md scale-105" 
                      : "bg-white/60 text-rose-700 hover:bg-rose-100"
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-bold">{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* Content Area */}
            <div className="glass rounded-3xl p-8 md:p-12 min-h-[400px]">
              <AnimatePresence mode="wait">
                {activeTab === 'message' && (
                  <motion.div
                    key="message"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6 text-center"
                  >
                    <h2 className="text-3xl font-bold text-rose-800 mb-6">رسالة حب من القلب</h2>
                    <div className="text-xl md:text-2xl leading-relaxed text-rose-900 space-y-4">
                      <p>في هذا اليوم المميز، وُلد أجمل ما في حياتي.</p>
                      <p>كل عام وأنتِ شريكة عمري، ونور عيني، وسر سعادتي.</p>
                      <p>أحببتكِ وسأظل أحبكِ في كل لحظة، وفي كل عام يمر علينا معاً.</p>
                      <p>أنتِ لستِ فقط حبيبتي، بل أنتِ عالمي كله.</p>
                    </div>
                    <div className="pt-8 flex justify-center gap-4">
                      <Stars className="text-rose-400 w-8 h-8" />
                      <Stars className="text-rose-400 w-8 h-8" />
                      <Stars className="text-rose-400 w-8 h-8" />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'wishes' && (
                  <motion.div
                    key="wishes"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <h2 className="text-3xl font-bold text-rose-800 text-center mb-8">أمنياتي لكِ في عامكِ الجديد</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { title: "سعادة دائمة", desc: "أتمنى أن لا تفارق الابتسامة وجهكِ الجميل أبداً.", icon: Sparkles },
                        { title: "صحة وعافية", desc: "أن يحفظكِ الله لي دائماً في أحسن حال.", icon: Heart },
                        { title: "تحقيق الأحلام", desc: "أن تصلي لكل ما تطمحين إليه، وسأكون دائماً بجانبكِ.", icon: Stars },
                        { title: "حب لا ينتهي", desc: "أن يكبر حبنا يوماً بعد يوم ونبقى معاً للأبد.", icon: Music },
                      ].map((wish, i) => (
                        <div key={i} className="bg-white/40 p-6 rounded-2xl border border-rose-100 flex gap-4 items-start">
                          <div className="p-3 bg-rose-100 rounded-xl text-rose-600">
                            <wish.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-rose-900 mb-1">{wish.title}</h3>
                            <p className="text-rose-700">{wish.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <footer className="text-center py-8">
              <p className="text-rose-600 flex items-center justify-center gap-2 text-lg">
                صُنع بكل حب من أجلكِ <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
              </p>
              <div className="mt-4 flex justify-center gap-6">
                 <button 
                  onClick={() => confetti({ particleCount: 100, spread: 100, origin: { y: 0.8 } })}
                  className="text-rose-400 hover:text-rose-600 transition-colors"
                 >
                   <Sparkles className="w-8 h-8" />
                 </button>
              </div>
            </footer>
          </motion.div>
        )}
      </main>
    </div>
  );
}
