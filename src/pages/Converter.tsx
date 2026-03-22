import { useState, useEffect } from 'react';
import { RefreshCcw, ArrowRightLeft, Coins, Loader2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

// Fallback static rates if the API is restricted or loading
const fallbackRates: Record<string, number> = {
  USD: 1, EUR: 0.92, GBP: 0.79, IDR: 15700, JPY: 151.50, AUD: 1.53, CAD: 1.36, SGD: 1.34, 
  AED: 3.67, THB: 36.50, MXN: 16.60, MYR: 4.75, VND: 24500, PHP: 56.20, ZAR: 18.90, BRL: 5.00, 
  INR: 83.30, CHF: 0.90, TRY: 32.20
};

export function Converter() {
  useSEO({
    title: "Global Currency Converter | Zenomad",
    description: "Convert digital nomad currencies globally. Check real-time exchange rates for your remote salary across USD, EUR, IDR, GBP, and 150+ popular currencies.",
    keywords: "currency converter, real time exchange rates, digital nomad currency, live forex"
  });

  const [rates, setRates] = useState<Record<string, number>>(fallbackRates);
  const [isLive, setIsLive] = useState(false);
  const [amountInput, setAmountInput] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('IDR');

  useEffect(() => {
    // Fetch Live Real-Time Data from Open ExchangeRate API
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(res => res.json())
      .then(data => {
        if (data && data.rates) {
          setRates(data.rates);
          setIsLive(true);
        }
      })
      .catch(err => {
        console.error("Failed to fetch live rates, using fallbacks.", err);
      });
  }, []);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const amount = Number(amountInput.replace(/[^0-9.]/g, '')) || 0;
  
  // Math: Convert to USD base first, then multiply by target rate
  const rateFromParam = rates[fromCurrency] || 1;
  const rateToParam = rates[toCurrency] || 1;
  const convertedAmount = (amount / rateFromParam) * rateToParam;

  // Helper formatter matching the previously requested dots system
  const formatValue = (num: number, currency: string) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2
    }).format(num);
  };

  // Only render keys that exist in our loaded rates dictionary
  const availableCurrencies = Object.keys(rates).sort();

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white flex items-center justify-center gap-3">
          <RefreshCcw className="w-8 h-8 text-blue-400" />
          Live Currency Converter
        </h2>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Quickly convert your salary or expenses between the world's most popular digital nomad currencies.
        </p>
      </section>

      <div className="max-w-xl mx-auto bg-[#111] border border-neutral-800/80 rounded-3xl p-6 md:p-10 shadow-2xl relative z-0">
        <div className="space-y-8">
          
          {/* Amount Input */}
          <div className="space-y-3 relative z-0">
            <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
              <Coins className="w-4 h-4" /> Amount
            </label>
            <input
              type="text"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value.replace(/[^0-9.]/g, ''))}
              placeholder="e.g. 1000"
              className="w-full bg-[#1a1a1a] text-3xl font-semibold border-b-2 border-transparent hover:border-neutral-800 focus:border-blue-500 rounded-xl px-6 py-5 text-neutral-100 placeholder-neutral-700 focus:outline-none transition-colors duration-200"
            />
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 relative z-20">
            {/* From */}
            <div className="w-full space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">From</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full bg-[#1a1a1a] appearance-none border border-neutral-800 focus:border-neutral-500 rounded-xl px-4 py-3 text-neutral-100 focus:outline-none cursor-pointer"
              >
                {availableCurrencies.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <button
              onClick={handleSwap}
              className="p-3 bg-neutral-800 hover:bg-neutral-700 rounded-full mt-6 shrink-0 transition-transform active:rotate-180"
              aria-label="Swap currencies"
            >
              <ArrowRightLeft className="w-5 h-5 text-white" />
            </button>

            {/* To */}
            <div className="w-full space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">To</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full bg-[#1a1a1a] appearance-none border border-neutral-800 focus:border-neutral-500 rounded-xl px-4 py-3 text-neutral-100 focus:outline-none cursor-pointer"
              >
                {availableCurrencies.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="h-px bg-neutral-800/80 w-full" />

          {/* Results */}
          <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-neutral-800">
            <p className="text-neutral-400 text-sm mb-2 font-medium tracking-wide">
              {formatValue(amount, fromCurrency)} =
            </p>
            <p className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
              {formatValue(convertedAmount, toCurrency)}
            </p>
            
            <div className="text-xs text-neutral-500 mt-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                {isLive ? (
                  <><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live mid-market rates</>
                ) : (
                  <><Loader2 className="w-3 h-3 animate-spin" /> Fetching latest rates...</>
                )}
              </span>
              <span>1 {fromCurrency} = {(1 / rateFromParam * rateToParam).toFixed(4)} {toCurrency}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
