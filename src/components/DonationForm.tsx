'use client';

import { useState } from 'react';

const PRESET_AMOUNTS = [25, 50, 100, 250];

export default function DonationForm() {
  const [selected, setSelected] = useState<number | 'custom'>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const amountDollars = selected === 'custom' ? Number(customAmount) : selected;

  async function handleDonate(provider: 'stripe' | 'square') {
    setError(null);

    if (!Number.isFinite(amountDollars) || amountDollars < 1) {
      setError('Enter an amount of at least $1.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amountCents: Math.round(amountDollars * 100), provider }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error ?? 'Something went wrong starting checkout.');
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError('Something went wrong starting checkout.');
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="grid grid-cols-4 gap-3">
        {PRESET_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => setSelected(amount)}
            className={`rounded-full border px-4 py-2.5 text-sm transition-colors ${
              selected === amount
                ? 'border-neutral-100 bg-neutral-100 text-neutral-950'
                : 'border-neutral-700 text-neutral-200 hover:border-neutral-500'
            }`}
          >
            ${amount}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label
          className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors ${
            selected === 'custom' ? 'border-neutral-100' : 'border-neutral-700'
          }`}
        >
          <span className="text-neutral-400">$</span>
          <input
            type="number"
            min="1"
            step="1"
            inputMode="decimal"
            placeholder="Other amount"
            value={customAmount}
            onFocus={() => setSelected('custom')}
            onChange={(e) => {
              setSelected('custom');
              setCustomAmount(e.target.value);
            }}
            className="w-full bg-transparent text-neutral-100 placeholder:text-neutral-500 focus:outline-none"
          />
        </label>
      </div>

      {error && <p className="mt-3 text-xs text-red-400">{error}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => handleDonate('stripe')}
          disabled={loading}
          className="flex-1 rounded-full bg-neutral-100 px-6 py-2.5 text-xs uppercase tracking-wide text-neutral-950 transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Starting checkout…' : 'Donate with Card'}
        </button>
        <button
          type="button"
          onClick={() => handleDonate('square')}
          disabled={loading}
          className="flex-1 rounded-full border border-neutral-700 px-6 py-2.5 text-xs uppercase tracking-wide text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white disabled:opacity-50"
        >
          {loading ? 'Starting checkout…' : 'Donate via Square'}
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-neutral-500">
        Donations support the gallery directly and aren&apos;t tax-deductible.
      </p>
    </div>
  );
}
