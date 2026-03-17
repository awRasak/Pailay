import Link from 'next/link';
import { Logo } from './logo';

export function Navbar() {
  return (
    <header className="section !py-6">
      <nav className="card flex items-center justify-between rounded-full px-6 py-4">
        <Logo />
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a className="text-[#0d201b] underline decoration-pink underline-offset-8" href="#">Home</a>
          <a href="#features">Earn</a>
          <a href="#features">Music</a>
          <a href="#features">Artist</a>
          <a href="#footer">Support</a>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#ecf7ef] px-3 py-1 text-sm font-semibold">₦0</span>
          <Link href="/auth" className="rounded-xl bg-green px-4 py-2 text-sm font-semibold text-dark">Get Started</Link>
        </div>
      </nav>
    </header>
  );
}
