import Link from 'next/link';
import { MusicPlayer } from '@/components/music-player';
import { availableSongs } from '@/lib/mock-data';

export default function ListenerDashboard() {
  return (
    <main className="section">
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="card p-5"><p className="text-sm text-slate-600">Earnings Balance</p><p className="mt-1 text-3xl font-bold">₦12,450</p></div>
        <div className="card p-5"><p className="text-sm text-slate-600">Daily Limit</p><p className="mt-1 text-3xl font-bold">8 / 20 listens</p></div>
        <div className="card p-5"><p className="text-sm text-slate-600">Wallet</p><Link href="/wallet" className="mt-1 inline-block text-2xl font-bold text-pink">Withdraw</Link></div>
      </div>

      <h1 className="mb-4 text-3xl font-bold">Available Songs</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {availableSongs.map((song) => (
          <MusicPlayer key={song.id} songId={song.id} title={`${song.title} • ${song.artist} • ₦${song.rewardPerListen}`} duration={song.duration} />
        ))}
      </div>
    </main>
  );
}
