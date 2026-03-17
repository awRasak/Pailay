import Link from 'next/link';

export default function AuthPage() {
  return (
    <main className="section max-w-xl">
      <div className="card p-8">
        <h1 className="text-3xl font-bold">Create your Pailay account</h1>
        <p className="mt-2 text-slate-600">Use email or continue with Google, then choose a role.</p>

        <form className="mt-6 space-y-4">
          <input className="w-full rounded-xl border px-4 py-3" placeholder="Email" type="email" />
          <input className="w-full rounded-xl border px-4 py-3" placeholder="Password" type="password" />
          <div>
            <p className="mb-2 text-sm font-semibold">Select role</p>
            <div className="flex gap-2">
              <label className="flex items-center gap-2 rounded-xl border px-4 py-2"><input type="radio" name="role" defaultChecked /> Listener</label>
              <label className="flex items-center gap-2 rounded-xl border px-4 py-2"><input type="radio" name="role" /> Artist</label>
            </div>
          </div>
          <button className="w-full rounded-xl bg-green px-4 py-3 font-semibold text-dark">Sign Up</button>
        </form>

        <form action="/api/auth/google" method="post" className="mt-4">
          <button className="w-full rounded-xl border px-4 py-3 font-semibold">Continue with Google</button>
        </form>

        <div className="mt-6 flex justify-between text-sm">
          <Link className="text-pink" href="/dashboard/listener">Listener demo</Link>
          <Link className="text-pink" href="/dashboard/artist">Artist demo</Link>
        </div>
      </div>
    </main>
  );
}
