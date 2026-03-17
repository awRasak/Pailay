export default function UploadPage() {
  return (
    <main className="section max-w-2xl">
      <div className="card p-8">
        <h1 className="text-3xl font-bold">Upload Music</h1>
        <p className="mt-2 text-slate-600">Upload audio and cover image, then assign a promotion budget.</p>
        <form className="mt-6 space-y-4" action="/api/songs" method="post">
          <input className="w-full rounded-xl border px-4 py-3" name="title" placeholder="Song title" required />
          <input className="w-full rounded-xl border px-4 py-3" type="number" name="budget" placeholder="Promotion budget (₦)" required />
          <input className="w-full rounded-xl border px-4 py-3" type="url" name="audioUrl" placeholder="Audio file URL" required />
          <input className="w-full rounded-xl border px-4 py-3" type="url" name="coverUrl" placeholder="Cover image URL" required />
          <button className="w-full rounded-xl bg-dark px-4 py-3 font-semibold text-white">Publish Track</button>
        </form>
      </div>
    </main>
  );
}
