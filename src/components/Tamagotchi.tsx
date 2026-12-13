import { useState, useEffect } from 'react';
import { Heart, Utensils, Gamepad2, Moon, X, Cat } from 'lucide-react';

interface PetStats {
  hunger: number;
  happiness: number;
  energy: number;
}

type Mood = 'sleep' | 'sad' | 'happy' | 'neutral';

const DEFAULT_STATS: PetStats = {
  hunger: 80,
  happiness: 85,
  energy: 90,
};

function getKuromiArt(mood: Mood): string {
  const eyes = {
    neutral: '⠀⠀⠀⠀⠈⣧⠀⣏⠀⢸⣿⠏⠀⠀⢀⣀⠀⠀⠀⢿⡿⠀⠈⡇⢠⠏⠀⠀⠀⠀',
    happy:   '⠀⠀⠀⠀⠈⣧⠀⣏⠀⣠⣿⣄⠀⠀⢀⣀⠀⠀⢀⣿⣄⠀⠀⡇⢠⠏⠀⠀⠀⠀',
    sad:     '⠀⠀⠀⠀⠈⣧⠀⣏⠀⢸⣿⠏⠀⠀⢀⣀⠀⠀⠀⢿⡿⠀⠈⡇⢠⠏⠀⠀⠀⠀',
    sleep:   '⠀⠀⠀⠀⠈⣧⠀⣏⠀⠤⠤⠄⠀⠀⢀⣀⠀⠀⠀⠤⠤⠄⠀⡇⢠⠏⠀⠀⠀⠀',
  }[mood];

  const mouth = {
    neutral: '⠀⠀⠀⠀⠀⠈⠳⣿⡀⠀⠀⠀⠀⠀⢌⣂⠅⠀⠀⠀⠀⢀⣼⡶⠋⠀⠀⠀⠀⠀',
    happy:   '⠀⠀⠀⠀⠀⠈⠳⣿⡀⠀⠀⠀⠀⠀⠳⠴⠃⠀⠀⠀⠀⢀⣼⡶⠋⠀⠀⠀⠀⠀',
    sad:     '⠀⠀⠀⠀⠀⠈⠳⣿⡀⠀⠂⠀⠀⠀⡰⢲⠀⠀⠀⠂⠀⢀⣼⡶⠋⠀⠀⠀⠀⠀',
    sleep:   '⠀⠀⠀⠀⠀⠈⠳⣿⡀⠀⠀⠀⠀⠀⢀⣀⠀⠀⠀⠀⠀⢀⣼⡶⠋⠀⠀⠀⠀⠀',
  }[mood];

  return [
    '⡤⠲⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡎⢑',
    '⠑⢲⠷⢤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⠶⠚⡟⠉',
    '⠀⠸⡇⠀⠈⠙⠲⢤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣠⠴⠚⠉⠀⠀⠀⡇⠀',
    '⠀⠀⡇⠀⠀⠀⠀⠀⠈⠙⣲⣀⠄⠠⠄⠒⠢⠤⠠⢴⠋⠁⠀⠀⠀⠀⠀⢸⠇⠀',
    '⠀⠀⣧⠀⠀⠀⠀⠀⣀⠏⠀⠀⠀⠀⠀⠀⢀⠀⠀⠈⠉⢳⡀⠀⠀⠀⠀⢸⠀⠀',
    '⠀⠀⢸⠀⠀⠀⣠⣾⠀⠀⠀⣂⡠⠤⢤⣤⠬⠤⢄⣰⠀⠀⠈⣷⡀⠀⠀⡾⠀⠀',
    '⠀⠀⠸⢦⣀⣼⠋⢏⢀⡜⠊⠁⢠⣾⣿⣿⣿⣦⠀⠈⠑⠶⡀⣹⠹⡦⠖⠃⠀⠀',
    '⠀⠀⠀⠀⢸⠃⠀⠀⠉⠀⠀⠀⠸⣁⣼⣿⣇⡸⠀⠀⠀⠀⠈⠁⠀⢻⡀⠀⠀⠀',
    '⠀⠀⠀⠀⣾⠀⠀⠀⣠⡴⠒⠉⠓⠲⢼⣈⠯⠒⠋⠙⠲⣄⠀⠀⠀⢸⡇⠀⠀⠀',
    '⠀⠀⠀⠀⢹⠀⠀⣰⠋⢲⣤⡀⠀⠀⠀⠀⠀⠀⠀⣠⣴⠋⢳⠀⠀⢸⠃⠀⠀⠀',
    eyes,
    mouth,
    '⠀⠀⠀⠀⠀⢀⡀⣀⠽⠓⠲⠤⢤⣤⣤⣤⣤⣤⡤⠤⠶⢯⡁⠀⠀⠀⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠣⠸⠛⠒⠒⢲⡀⠀⣀⡤⠦⣄⠀⢠⠖⠒⠒⠻⣀⠇⠀⠀⠀⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢔⢑⠋⠁⠀⠀⠀⢹⠉⡂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀',
  ].join('\n');
}

function getHelloKittyArt(mood: Mood): string {
  const eyesAndNose = {
    neutral: '⠀⠀⠈⣷⣀⡀⠀⠘⠿⠇⠀⠀⠀⢀⣀⣀⠀⠀⠀⠀⠿⠟⠀⠀⠀⠲⣾⠦⢤⠀',
    happy:   '⠀⠀⠈⣷⣀⡀⠀⣠⠶⣄⠀⠀⠀⢀⣀⣀⠀⠀⠀⣠⠶⣄⠀⠀⠀⠲⣾⠦⢤⠀',
    sad:     '⠀⠀⠈⣷⣀⡀⠀⠘⠿⠇⠀⠀⠀⢀⣀⣀⠀⠀⠀⠀⠿⠟⠀⠀⠀⠲⣾⠦⢤⠀',
    sleep:   '⠀⠀⠈⣷⣀⡀⠀⠒⠒⠒⠀⠀⠀⢀⣀⣀⠀⠀⠀⠒⠒⠒⠀⠀⠀⠲⣾⠦⢤⠀',
  }[mood];

  const cheeksAndMouth = {
    neutral: '⠀⠀⠋⠙⣧⣀⡀⠀⠀⠀⠀⠀⠀⠘⠦⠼⠃⠀⠀⠀⠀⠀⠀⠀⢤⣼⣏⠀⠀⠀',
    happy:   '⠀⠀⠋⠙⣧⣀⡀⠀⠒⠒⠀⠀⠀⠘⠦⠼⠃⠀⠀⠀⠒⠒⠀⠀⢤⣼⣏⠀⠀⠀',
    sad:     '⠀⠀⠋⠙⣧⣀⡀⠀⠠⠄⠀⠀⠀⢀⡤⢤⡀⠀⠀⠀⠠⠄⠀⠀⢤⣼⣏⠀⠀⠀',
    sleep:   '⠀⠀⠋⠙⣧⣀⡀⠀⠀⠀⠀⠀⠀⢀⣀⣀⠀⠀⠀⠀⠀⠀⠀⢤⣼⣏⠀⠀⠀',
  }[mood];

  return [
    '⠀⠀⠀⠀⢀⣀⣀⡀⠀⠀⠀⠀⠀⠀⠀⣠⠾⠛⠶⣄⢀⣠⣤⠴⢦⡀⠀⠀⠀⠀',
    '⠀⠀⠀⢠⡿⠉⠉⠉⠛⠶⠶⠖⠒⠒⣾⠋⠀⢀⣀⣙⣯⡁⠀⠀⠀⣿⠀⠀⠀⠀',
    '⠀⠀⠀⢸⡇⠀⠀⠀⠀⠀⠀⠀⠀⢸⡏⠀⠀⢯⣼⠋⠉⠙⢶⠞⠛⠻⣆⠀⠀⠀',
    '⠀⠀⠀⢸⣧⠆⠀⠀⠀⠀⠀⠀⠀⠀⠻⣦⣤⡤⢿⡀⠀⢀⣼⣷⠀⠀⣽⠀⠀⠀',
    '⠀⠀⠀⣼⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠙⢏⡉⠁⣠⡾⣇⠀⠀⠀',
    '⠀⠀⢰⡏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⠋⠉⠀⢻⡀⠀⠀',
    '⣀⣠⣼⣧⣤⠀⠀⠀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⡀⠀⠀⠐⠖⢻⡟⠓⠒',
    eyesAndNose,
    cheeksAndMouth,
    '⠀⠀⢀⠴⠚⠻⢧⣄⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣤⠞⠉⠉⠓⠀⠀',
    '⠀⠀⠀⠀⠀⠀⠀⠈⠉⠛⠛⠶⠶⠶⣶⣤⣴⡶⠶⠶⠟⠛⠉⠀⠀⠀⠀⠀⠀⠀',
  ].join('\n');
}

export default function Tamagotchi() {
  const [isOpen, setIsOpen] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

  const [stats, setStats] = useState<PetStats>(() => {
    try {
      const saved = localStorage.getItem('ysa-tamagotchi-stats');
      return saved ? JSON.parse(saved) : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  });

  const [actionText, setActionText] = useState<string>(() =>
    document.documentElement.classList.contains('dark')
      ? 'Plotting mischief & coding!'
      : 'Ready to bake & sketch!'
  );
  const [isSleeping, setIsSleeping] = useState(false);

  // Watch for light/dark mode toggle changes on <html>
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const darkActive = document.documentElement.classList.contains('dark');
      setIsDark(darkActive);
      setActionText(
        darkActive ? 'Switched to Kuromi mode!' : 'Switched to Hello Kitty mode!'
      );
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ysa-tamagotchi-stats', JSON.stringify(stats));
    } catch {}
  }, [stats]);

  // Passive stat tick every 3 seconds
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
    if (isSleeping) return setActionText('Shh... sleeping!');
    setStats((prev) => ({
      ...prev,
      hunger: clamp(prev.hunger + 15),
      energy: clamp(prev.energy + 5),
    }));
    setActionText(
      isDark
        ? 'Munched on pickled shallots!'
        : 'Nom nom! Ate a warm apple pie.'
    );
  };

  const handlePet = () => {
    if (isSleeping) return setActionText('Purrs softly in its sleep...');
    setStats((prev) => ({
      ...prev,
      happiness: clamp(prev.happiness + 15),
    }));
    setActionText(
      isDark ? 'Hmph! Fine, I like headpats...' : 'Purrrr~ Bow straightened!'
    );
  };

  const handlePlay = () => {
    if (isSleeping) return setActionText('Wake up first to play!');
    if (stats.energy < 15) return setActionText('Too tired! Needs a nap.');
    setStats((prev) => ({
      ...prev,
      hunger: clamp(prev.hunger - 10),
      happiness: clamp(prev.happiness + 20),
      energy: clamp(prev.energy - 15),
    }));
    setActionText(
      isDark ? 'Wrote in the Kuromi Note!' : 'Played piano & drew sketches!'
    );
  };

  const toggleSleep = () => {
    setIsSleeping((prev) => {
      const next = !prev;
      setActionText(
        next ? 'Zzz... Recharging energy.' : 'Woke up refreshed!'
      );
      return next;
    });
  };

  const getMood = (): Mood => {
    if (isSleeping) return 'sleep';
    if (stats.hunger < 30 || stats.happiness < 30) return 'sad';
    if (stats.happiness >= 85) return 'happy';
    return 'neutral';
  };

  const currentMood = getMood();
  const sysTitle = isDark ? 'KUROMI.SYS' : 'KITTY.SYS';
  const needsAttention = stats.hunger < 30 || stats.happiness < 30;

  const statBars = [
    { label: 'HUNGER', value: stats.hunger },
    { label: 'HAPPY', value: stats.happiness },
    { label: 'ENERGY', value: stats.energy },
  ];

  // Minimized Floating Launcher Button
  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Open ${sysTitle} Tamagotchi`}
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
        <span className="font-pixel text-xs">{sysTitle}</span>
      </button>
    );
  }

  // Open Pop-up Window
  return (
    <>
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs sm:hidden"
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-label={`${sysTitle} Tamagotchi`}
        className="fixed z-50 inset-x-4 top-1/2 -translate-y-1/2 sm:inset-auto sm:bottom-6 sm:right-6 sm:translate-y-0 sm:w-80 rounded-2xl border-2 border-line bg-card p-4 shadow-2xl select-none"
      >
        {/* Top Window Bar */}
        <div className="flex items-center justify-between text-xs font-pixel text-muted mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>{sysTitle}</span>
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
        <div className="rounded-xl border border-line bg-canvas p-3.5 flex flex-col items-center justify-center text-center">
          <div className="relative flex items-center justify-center py-1">
            <pre
              className={`font-mono text-[7px] sm:text-[7.5px] leading-[1.05] tracking-normal whitespace-pre transition-opacity duration-300 ${
                isSleeping ? 'opacity-70' : 'opacity-100'
              }`}
            >
              {isDark
                ? getKuromiArt(currentMood)
                : getHelloKittyArt(currentMood)}
            </pre>
            {isSleeping && (
              <span className="absolute -top-0.5 right-0 font-pixel text-[10px] text-accent animate-pulse">
                zZ
              </span>
            )}
          </div>

          <p className="font-pixel text-[11px] text-muted mt-2 min-h-[1rem]">
            {actionText}
          </p>

          {/* Stat Bars */}
          <div className="w-full grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-line">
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