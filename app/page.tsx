import Link from 'next/link';
import { Navbar } from '@/components/navbar';

const features = [
  {
    title: 'Earn & Discover',
    body: 'Get paid to listen to your favorite Nigerian and international tracks while discovering new artists.'
  },
  {
    title: 'Support Artists & Community',
    body: 'Directly support musicians you love and connect with a vibrant community of fellow music enthusiasts.'
  },
  {
    title: 'Easy & Rewarding',
    body: 'Earn rewards, track your wallet, and cash out earnings with transparent withdrawal fees.'
  }
];

export default function LandingPage() {
  return (
    <main className="overflow-x-hidden bg-[#f8fffc]">
      <Navbar />

      <section className="section grid items-center gap-10 pb-24 pt-8 md:grid-cols-2">
        <div>
          <h1 className="max-w-lg text-5xl font-bold leading-tight text-[#0d201b] md:text-6xl">Listen to music and make money</h1>
          <p className="mt-5 max-w-md text-lg text-slate-600">
            Turn your passion for music into profit. Connect with artists, discover new tracks, and get paid while supporting your favorites.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/auth" className="rounded-xl bg-green px-6 py-3 font-semibold text-dark">Get Started</Link>
            <Link href="/dashboard/listener" className="rounded-xl border border-pink px-6 py-3 font-semibold text-pink">Start Listening</Link>
          </div>
        </div>
        <div className="relative rounded-[3rem] bg-mint p-8">
          <img
            src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900"
            alt="Listener"
            className="h-[430px] w-full rounded-[2rem] object-cover"
          />
          <span className="absolute right-6 top-6 rounded-full bg-pink/90 px-4 py-2 text-3xl font-bold text-white">$2</span>
          <span className="absolute left-4 top-20 rounded-full bg-white px-4 py-2 text-2xl font-bold text-pink">£30</span>
        </div>
      </section>

      <section id="features" className="bg-[#eafaf2]">
        <div className="section">
          <h2 className="text-center text-4xl font-bold">Features</h2>
          <p className="mt-2 text-center text-slate-600">What can you do on Pailay?</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="card rounded-3xl p-7">
                <h3 className="text-3xl font-bold leading-tight">{feature.title}</h3>
                <p className="mt-4 text-slate-600">{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="rounded-3xl bg-dark px-8 py-7 text-white md:flex md:items-center md:justify-between">
          <p className="text-3xl font-semibold">Join Pailay today and start earning.</p>
          <Link href="/auth" className="mt-4 inline-block rounded-xl bg-pink px-6 py-3 font-semibold md:mt-0">Get Started</Link>
        </div>
      </section>

      <footer id="footer" className="bg-dark py-14 text-white">
        <div className="section !py-0">
          <p className="text-4xl font-semibold">Pailay</p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/80">
            <span>Earn</span>
            <span>Artist</span>
            <span>Community</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
