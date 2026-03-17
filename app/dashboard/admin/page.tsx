import { fraudSignals } from '@/lib/mock-data';

export default function AdminDashboard() {
  return (
    <main className="section">
      <h1 className="mb-6 text-3xl font-bold">Admin Console</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-xl font-bold">User Management</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>• Suspend / activate users</li>
            <li>• Update listener or artist roles</li>
            <li>• Review KYC and payout eligibility</li>
          </ul>
        </div>
        <div className="card p-5">
          <h2 className="text-xl font-bold">Pending Withdrawals</h2>
          <p className="mt-2 text-sm text-slate-600">Approve or reject payout requests after fraud checks.</p>
          <button className="mt-4 rounded-lg bg-dark px-4 py-2 text-sm font-semibold text-white">Review Queue</button>
        </div>
      </div>

      <div className="card mt-6 p-5">
        <h2 className="text-xl font-bold">Fraud Signals</h2>
        <div className="mt-3 space-y-2">
          {fraudSignals.map((signal) => (
            <div key={signal.id} className="flex items-center justify-between rounded-xl border p-3 text-sm">
              <p>
                <span className="font-semibold">{signal.user}</span> — {signal.signal}
              </p>
              <span className={`rounded-full px-2 py-1 text-xs ${signal.severity === 'high' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                {signal.severity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
