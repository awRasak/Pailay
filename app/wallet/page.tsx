export default function WalletPage() {
  return (
    <main className="section max-w-2xl">
      <div className="card p-8">
        <h1 className="text-3xl font-bold">Wallet & Withdrawals</h1>
        <p className="mt-2 text-slate-600">Available balance: ₦12,450</p>
        <form action="/api/withdrawals" method="post" className="mt-6 space-y-4">
          <input name="amount" type="number" className="w-full rounded-xl border px-4 py-3" placeholder="Amount" required />
          <select name="provider" className="w-full rounded-xl border px-4 py-3">
            <option value="paystack">Paystack (Nigeria)</option>
            <option value="stripe">Stripe</option>
          </select>
          <button className="w-full rounded-xl bg-green px-4 py-3 font-semibold text-dark">Request Withdrawal</button>
        </form>
      </div>
    </main>
  );
}
