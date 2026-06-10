import React, { useState, useRef } from 'react';
import { Play, RotateCcw, AlertTriangle, CheckCircle, Crosshair } from 'lucide-react';

interface Target {
  id: number;
  x: number;
  y: number;
  size: number;
}

type GameMode = 'violated' | 'respected';

export const FittsGame: React.FC = () => {
  const [gameMode, setGameMode] = useState<GameMode>('respected');
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'completed'>('idle');
  const [currentTargetIndex, setCurrentTargetIndex] = useState<number>(0);
  const [misses, setMisses] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [endTime, setEndTime] = useState<number>(0);
  const [targets, setTargets] = useState<Target[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Score history for comparison
  const [scores, setScores] = useState<{
    violated: { time: number; accuracy: number } | null;
    respected: { time: number; accuracy: number } | null;
  }>({ violated: null, respected: null });

  // Initialize targets based on mode
  const initGame = () => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth || 600;
    const height = containerRef.current.clientHeight || 280;

    const newTargets: Target[] = [];

    if (gameMode === 'violated') {
      // Violated mode: Tiny targets (8px) scattered randomly far apart
      const sizes = [6, 8, 6, 8, 6];
      // Random coordinates ensuring they are spread out
      for (let i = 0; i < 5; i++) {
        // Set positions with safe padding inside container
        const x = 30 + Math.random() * (width - 60);
        const y = 30 + Math.random() * (height - 60);
        newTargets.push({ id: i + 1, x, y, size: sizes[i] });
      }
    } else {
      // Respected mode: Comfortable buttons (44px) placed in a neat grouped row
      const buttonSize = 46;
      const spacing = 64;
      const startX = (width - (5 * buttonSize + 4 * spacing)) / 2;
      const centerY = height / 2 - buttonSize / 2;

      for (let i = 0; i < 5; i++) {
        newTargets.push({
          id: i + 1,
          x: startX + i * (buttonSize + spacing),
          y: centerY,
          size: buttonSize,
        });
      }
    }

    setTargets(newTargets);
    setCurrentTargetIndex(0);
    setMisses(0);
    setStartTime(Date.now());
    setGameState('playing');
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameState !== 'playing') return;

    // Check if click was on target
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const target = targets[currentTargetIndex];
    if (!target) return;

    // Calculate distance to target center
    let isHit = false;
    if (gameMode === 'violated') {
      // Tiny dot centering calculations
      const dist = Math.sqrt(
        Math.pow(clickX - target.x, 2) + Math.pow(clickY - target.y, 2)
      );
      // Fitts law violated has very small click bounds
      isHit = dist <= target.size / 2 + 2; // slight tolerance
    } else {
      // Rich button hit test
      isHit = 
        clickX >= target.x && 
        clickX <= target.x + target.size &&
        clickY >= target.y && 
        clickY <= target.y + target.size;
    }

    if (isHit) {
      if (currentTargetIndex === targets.length - 1) {
        // Game complete
        const finalTime = (Date.now() - startTime) / 1000;
        setEndTime(Date.now());
        setGameState('completed');
        
        const totalClicks = targets.length + misses;
        const accuracy = Math.round((targets.length / totalClicks) * 100);

        setScores((prev) => ({
          ...prev,
          [gameMode]: { time: finalTime, accuracy },
        }));
      } else {
        setCurrentTargetIndex((prev) => prev + 1);
      }
    } else {
      setMisses((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setGameState('idle');
    setCurrentTargetIndex(0);
    setMisses(0);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-slate-100 pb-4 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Module 4: UX Laws in Code — Fitts's Law</h3>
          <p className="text-sm text-slate-500 mt-1">
            <strong>Fitts's Law:</strong> The time to acquire a target is a function of the distance to and size of the target.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-slate-100 p-1 rounded-lg gap-1 border border-slate-200 self-start">
          <button
            onClick={() => {
              setGameMode('respected');
              resetGame();
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
              gameMode === 'respected'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Respected Mode
          </button>
          <button
            onClick={() => {
              setGameMode('violated');
              resetGame();
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
              gameMode === 'violated'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Violated Mode
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* GAME ARENA (Left 7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
            <span className="flex items-center gap-1.5">
              <Crosshair className="h-4 w-4 text-indigo-650" />
              Target Tracker: <strong className="text-slate-900">{gameState === 'playing' ? `${currentTargetIndex + 1} / 5` : 'Idle'}</strong>
            </span>
            <span>Misses / Misclicks: <strong className="text-rose-600">{misses}</strong></span>
          </div>

          <div
            ref={containerRef}
            onClick={handleContainerClick}
            className={`relative h-[280px] rounded-xl border border-slate-200 select-none overflow-hidden cursor-crosshair transition-colors duration-300 ${
              gameState === 'playing'
                ? 'bg-slate-950/5 border-indigo-300 shadow-inner'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            {/* IDLE SCREEN */}
            {gameState === 'idle' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className={`p-3 rounded-full ${gameMode === 'respected' ? 'bg-emerald-50 text-emerald-600 border border-emerald-150' : 'bg-rose-50 text-rose-600 border border-rose-150'}`}>
                  {gameMode === 'respected' ? <CheckCircle className="h-8 w-8" /> : <AlertTriangle className="h-8 w-8" />}
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-850">
                    {gameMode === 'respected' ? 'Fitts\'s Law Respected Target Test' : 'Fitts\'s Law Violated Target Test'}
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm">
                    {gameMode === 'respected'
                      ? 'Targets are grouped horizontal blocks (46px size) with focus rings, hover sizes, and tight spacing. Quick and comfortable to click.'
                      : 'Targets are microscopic (6-8px dots) randomly placed at extreme distances. Highly frustrating, slow, and prone to error.'}
                  </p>
                </div>
                <button
                  onClick={initGame}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-905 text-white hover:bg-slate-805 text-xs font-bold rounded-lg transition-transform active:scale-95 shadow-md cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-white" />
                  <span>Start Click Test</span>
                </button>
              </div>
            )}

            {/* PLAYING SCREEN */}
            {gameState === 'playing' && (
              <>
                {gameMode === 'violated'
                  ? // Violated targets (micro dots)
                    targets.map((t, idx) => {
                      const isActive = idx === currentTargetIndex;
                      return (
                        <div
                          key={t.id}
                          style={{
                            left: `${t.x}px`,
                            top: `${t.y}px`,
                            width: `${t.size}px`,
                            height: `${t.size}px`,
                          }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border pointer-events-none transition-all ${
                            isActive
                              ? 'bg-rose-500 border-rose-600 ring-4 ring-rose-200/50'
                              : 'bg-slate-400 border-slate-500 opacity-60'
                          }`}
                        />
                      );
                    })
                  : // Respected targets (comfortable buttons)
                    targets.map((t, idx) => {
                      const isActive = idx === currentTargetIndex;
                      return (
                        <button
                          key={t.id}
                          style={{
                            left: `${t.x}px`,
                            top: `${t.y}px`,
                            width: `${t.size}px`,
                            height: `${t.size}px`,
                          }}
                          className={`absolute rounded-xl border flex items-center justify-center font-bold text-sm pointer-events-none transition-all ${
                            isActive
                              ? 'bg-indigo-600 border-indigo-700 text-white shadow-md ring-4 ring-indigo-200'
                              : idx < currentTargetIndex
                              ? 'bg-slate-100 border-slate-200 text-slate-400'
                              : 'bg-white border-slate-250 text-slate-700 opacity-70'
                          }`}
                        >
                          {t.id}
                        </button>
                      );
                    })}
              </>
            )}

            {/* COMPLETED SCREEN */}
            {gameState === 'completed' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-3">
                <span className="text-[10px] font-bold tracking-widest uppercase text-indigo-600 bg-indigo-50 border border-indigo-150 px-2.5 py-0.5 rounded-full">
                  Test Complete
                </span>
                <div className="grid grid-cols-2 gap-6 py-2">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-semibold uppercase">Total Time</span>
                    <span className="text-3xl font-black text-slate-800">
                      {((endTime - startTime) / 1000).toFixed(2)}s
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block font-semibold uppercase">Accuracy</span>
                    <span className="text-3xl font-black text-slate-800">
                      {Math.round((targets.length / (targets.length + misses)) * 100)}%
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={initGame}
                    className="flex items-center gap-1 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-xs font-bold rounded-lg text-white transition-all active:scale-95 cursor-pointer shadow"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Retry Mode
                  </button>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-1 px-3.5 py-2 bg-white border border-slate-250 hover:bg-slate-50 text-xs font-bold rounded-lg text-slate-700 transition-all active:scale-95 cursor-pointer shadow-sm"
                  >
                    Back to Info
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* METRICS & ANALYSIS HUD (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-slate-200 rounded-xl p-6 bg-slate-50/50">
          <div className="space-y-4">
            <span className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wide bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-md">
              Fitts's Report Matrix
            </span>

            {/* Score comparison card */}
            <div className="space-y-3">
              <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between shadow-sm">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-slate-700">Respected Mode</span>
                  <span className="text-[10px] text-slate-400 block">46px toolbar buttons</span>
                </div>
                <div className="text-right">
                  {scores.respected ? (
                    <>
                      <span className="text-sm font-bold text-emerald-600 block">{scores.respected.time.toFixed(2)}s</span>
                      <span className="text-[9px] text-slate-450 block font-semibold">{scores.respected.accuracy}% Acc</span>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400 italic">No score yet</span>
                  )}
                </div>
              </div>

              <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between shadow-sm">
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-slate-700 font-sans">Violated Mode</span>
                  <span className="text-[10px] text-slate-400 block">8px random dots</span>
                </div>
                <div className="text-right">
                  {scores.violated ? (
                    <>
                      <span className="text-sm font-bold text-rose-600 block">{scores.violated.time.toFixed(2)}s</span>
                      <span className="text-[9px] text-slate-450 block font-semibold">{scores.violated.accuracy}% Acc</span>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400 italic">No score yet</span>
                  )}
                </div>
              </div>
            </div>

            {/* Score math comparison */}
            {scores.respected && scores.violated && (
              <div className="p-3 bg-indigo-50/50 border border-indigo-150 rounded-xl text-xs text-indigo-950 font-mono space-y-1.5">
                <div className="font-bold flex items-center gap-1">
                  <span>💡 Analysis:</span>
                </div>
                <div>• Time Saved: <strong className="text-emerald-700">{(scores.violated.time - scores.respected.time).toFixed(2)} seconds faster</strong> under Respected sizing.</div>
                <div>• Errors Reduced: <strong className="text-emerald-700">{(scores.respected.accuracy - scores.violated.accuracy)}% accuracy increase</strong>.</div>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-550 leading-relaxed font-mono">
            <strong className="text-slate-800 block mb-1">📐 Fitts's Formula:</strong>
            <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-800 text-[11px]">ID = log₂(2D / W)</code>
            <div className="mt-1.5">
              Where <code className="text-slate-700">D</code> is Distance and <code className="text-slate-700">W</code> is Target Width. Shrinking the target width <code className="text-slate-700">W</code> from 46px to 8px increases the index of difficulty logarithmically, resulting in mouse target misclicks and visual fatigue.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
