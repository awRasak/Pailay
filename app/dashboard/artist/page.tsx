import Link from 'next/link';
import { artistAnalytics } from '@/lib/mock-data';

export default function ArtistDashboard() {
  return (
    <main className="section">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Artist Dashboard</h1>
        <Link href="/upload" className="rounded-xl bg-green px-4 py-2 font-semibold text-dark">Upload Track</Link>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div className="card p-5"><p className="text-sm text-slate-600">Total Plays</p><p className="text-3xl font-bold">{artistAnalytics.totalPlays}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-600">Engagement</p><p className="text-3xl font-bold">{artistAnalytics.engagement}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-600">Cost Per Play</p><p className="text-3xl font-bold">₦{artistAnalytics.costPerPlay}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-600">Budget Left</p><p className="text-3xl font-bold">₦{artistAnalytics.spendLeft}</p></div>
      </div>
    </main>
  );
}
