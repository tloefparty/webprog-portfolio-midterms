import { useState, useEffect } from 'react';
import { Heart, Utensils, Gamepad2, Moon, X, Cat } from 'lucide-react';

interface PetStats {
  hunger: number;
  happiness: number;
  energy: number;
}

const DEFAULT_STATS: PetStats = {
  hunger: 80,
  happiness: 85,
  energy: 90,
};

export default function Tamagotchi() {
  const [isOpen, setIsOpen] = useState(false);

  const [stats, setStats] = useState<PetStats>(() => {
    try {
      const saved = localStorage.getItem('ysa-tamagotchi-stats');
      return saved ? JSON.parse(saved) : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  });

  const [actionText, setActionText] = useState('Ready to code & sketch!');
  const [isSleeping, setIsSleeping] = useState(false);

  useEffect(() => {
    localStorage.setItem('ysa-tamagotchi-stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStats((prev) => ({
        hunger: Math.max(0, prev.hunger - 2),
        happiness: Math.max(0, prev.happiness - 2),
        energy: isSleeping
          ? Math.min(100, prev.energy + 5)
          : Math.max(0, prev.energy - 1),
      }));
    }, 3000);

    return () => clearInterval(timer);
  }, [isSleeping]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const clamp = (val: number) => Math.min(100, Math.max(0, val));

  const handleFeed = () => {
    if (isSleeping) return setActionText('Shh... kitty is sleeping!');
    setStats((prev) => ({
      ...prev,
      hunger: clamp(prev.hunger + 15),
      energy: clamp(prev.energy + 5),
    }));
    setActionText('Nom nom! Ate a crunchy fish treat.');
  };

  const handlePet = () => {
    if (isSleeping) return setActionText('Purrs softly in its sleep...');
    setStats((prev) => ({
      ...prev,
      happiness: clamp(prev.happiness + 15),
    }));
    setActionText('Purrrr~ Happiness increased!');
  };

  const handlePlay = () => {
    if (isSleeping) return setActionText('Wake kitty up first to play!');
    if (stats.energy < 15) return setActionText('Too tired to play! Needs a nap.');
    setStats((prev) => ({
      ...prev,
      hunger: clamp(prev.hunger - 10),
      happiness: clamp(prev.happiness + 20),
      energy: clamp(prev.energy - 15),
    }));
    setActionText('Chased a yarn ball across the screen!');
  };

  const toggleSleep = () => {
    setIsSleeping((prev) => {
      const next = !prev;
      setActionText(next ? 'Zzz... Recharging energy.' : 'Woke up refreshed!');
      return next;
    });
  };

  const getCatFace = () => {
    if (isSleeping) {
      return ['   /\\_/\\   zZ', '  ( -.- ) z  ', '   > ~ <     '];
    }
    if (stats.hunger < 30 || stats.happiness < 30) {
      return ['   /\\_/\\   ', '  ( T_T )  ', '   > ^ <   '];
    }
    if (stats.happiness >= 85) {
      return ['   /\\_/\\   ', '  ( ^.^ )  ', '   > w <   '];
    }
    return ['   /\\_/\\   ', '  ( o.o )  ', '   > ^ <   '];
  };

  const needsAttention = stats.hunger < 30 || stats.happiness < 30;

  const statBars = [
    { label: 'HUNGER', value: stats.hunger },
    { label: 'HAPPY', value: stats.happiness },
    { label: 'ENERGY', value: stats.energy },
  ];

  // Minimized Floating Launcher Button (Desktop & Mobile)
  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Gray Cat Tamagotchi"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full border-2 border-line bg-card px-4 py-2.5 shadow-lg hover:border-accent hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer select-none"
      >
        <span className="relative flex items-center justify-center">
          <Cat className="w-4 h-4 text-accent" />
          {needsAttention && (
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
          )}
        </span>
        <span className="font-pixel text-xs">GRAY_CAT.SYS</span>
      </button>
    );
  }

  // Open Pop-up Window (Centered Modal on Mobile, Floating Corner Card on Desktop)
  return (
    <>
      {/* Mobile backdrop overlay (tap outside to close on small screens) */}
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs sm:hidden"
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-label="Gray Cat Tamagotchi"
        className="fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 sm:inset-auto sm:bottom-6 sm:right-6 sm:translate-y-0 sm:w-80 rounded-2xl border-2 border-line bg-card p-4 shadow-2xl select-none"
      >
        {/* Top Window Bar with Close Button */}
        <div className="flex items-center justify-between text-xs font-pixel text-muted mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>GRAY_CAT.SYS</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px]">{isSleeping ? 'SLEEP' : 'ONLINE'}</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Tamagotchi window"
              className="p-1 rounded-md border border-line bg-canvas text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* LCD Screen */}
        <div className="rounded-xl border border-line bg-canvas p-4 flex flex-col items-center justify-center text-center">
          <pre className="font-pixel text-2xl leading-tight">
            {getCatFace().join('\n')}
          </pre>

          <p className="font-pixel text-xs text-muted mt-2.5 min-h-[1.25rem]">
            {actionText}
          </p>

          {/* Stat Bars */}
          <div className="w-full grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-line">
            {statBars.map(({ label, value }) => (
              <div key={label} className="space-y-1">
                <div className="flex justify-between font-pixel text-[10px] text-muted">
                  <span>{label}</span>
                  <span>{value}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-line overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Control Buttons */}
        <div className="grid grid-cols-4 gap-1.5 mt-3">
          <button
            type="button"
            onClick={handleFeed}
            className="flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border border-line bg-canvas text-[11px] font-medium hover:border-accent active:scale-95 transition cursor-pointer"
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Feed</span>
          </button>

          <button
            type="button"
            onClick={handlePet}
            className="flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border border-line bg-canvas text-[11px] font-medium hover:border-accent active:scale-95 transition cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Pet</span>
          </button>

          <button
            type="button"
            onClick={handlePlay}
            className="flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border border-line bg-canvas text-[11px] font-medium hover:border-accent active:scale-95 transition cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Play</span>
          </button>

          <button
            type="button"
            onClick={toggleSleep}
            className="flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border border-line bg-canvas text-[11px] font-medium hover:border-accent active:scale-95 transition cursor-pointer"
          >
            <Moon className="w-3.5 h-3.5" />
            <span>{isSleeping ? 'Wake' : 'Sleep'}</span>
          </button>
        </div>
      </div>
    </>
  );
}