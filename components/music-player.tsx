'use client';

import { useMemo, useState } from 'react';

export function MusicPlayer({ songId, title, duration = 180 }: { songId: string; title: string; duration?: number }) {
  const [playTime, setPlayTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const completion = useMemo(() => Math.min(100, Math.round((playTime / duration) * 100)), [playTime, duration]);
  const valid = playTime >= 30;

  function togglePlay() {
    setIsPlaying((prev) => !prev);
  }

  function simulateTick() {
    if (!isPlaying) return;
    setPlayTime((t) => Math.min(duration, t + 5));
  }

  async function recordListen() {
    await fetch('/api/listen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ songId, playTime, completion })
    });
  }

  return (
    <div className="card p-4">
      <p className="font-semibold">{title}</p>
      <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-green transition-all" style={{ width: `${completion}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
        <span>{playTime}s played</span>
        <span>{completion}% complete</span>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={togglePlay} className="rounded-lg bg-dark px-3 py-2 text-xs font-semibold text-white">
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={simulateTick} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold">
          +5s
        </button>
        <button onClick={recordListen} className="rounded-lg bg-pink px-3 py-2 text-xs font-semibold text-white">
          Save Listen
        </button>
      </div>
      <p className={`mt-3 text-xs font-medium ${valid ? 'text-emerald-600' : 'text-amber-600'}`}>
        {valid ? 'Valid listen threshold met (30s+).' : 'Play at least 30 seconds to earn.'}
      </p>
    </div>
  );
}
