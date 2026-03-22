import { useState, useMemo } from 'react';
import { Wallet, Home, MapPin, Calculator, Target, Coffee, Wifi, ArrowRight, DollarSign, Info, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import { countries } from '../data';
import { SearchableSelect } from '../components/SearchableSelect';
import { useSEO } from '../hooks/useSEO';

export function Compare() {
  const [grossSalaryInput, setGrossSalaryInput] = useState<string>('100000');
  const [homeCtryId, setHomeCtryId] = useState<string>('us');
  const [destCtryId, setDestCtryId] = useState<string>('id-bali');

  useSEO({
    title: "Compare Taxes | Zenomad",
    description: "Compare your digital nomad tax footprint and cost of living globally."
  });

  const grossSalary = Number(grossSalaryInput) || 0;

  const homeCountry = useMemo(() => countries.find(c => c.id === homeCtryId) || countries[0], [homeCtryId]);
  const destCountry = useMemo(() => countries.find(c => c.id === destCtryId) || countries[1], [destCtryId]);

  const results = useMemo(() => {
    const homeTax = homeCountry.calculateTax(grossSalary);
    const homeNetAnnual = grossSalary - homeTax;
    const homeNetMonthly = homeNetAnnual / 12;
    const homeExpensesMonthly = homeCountry.costOfLiving.rent + homeCountry.costOfLiving.groceries + homeCountry.costOfLiving.internet;
    const homeSavingsMonthly = homeNetMonthly - homeExpensesMonthly;

    const destTax = destCountry.calculateTax(grossSalary);
    const destNetAnnual = grossSalary - destTax;
    const destNetMonthly = destNetAnnual / 12;
    const destExpensesMonthly = destCountry.costOfLiving.rent + destCountry.costOfLiving.groceries + destCountry.costOfLiving.internet;
    const destSavingsMonthly = destNetMonthly - destExpensesMonthly;

    const calculateScore = (savings: number) => Math.min(Math.max(Math.round((savings / 10000) * 100), 0), 100);
    
    return {
      home: { tax: homeTax, netMonthly: homeNetMonthly, expensesMonthly: homeExpensesMonthly, savingsMonthly: homeSavingsMonthly, score: calculateScore(homeSavingsMonthly) },
      dest: { tax: destTax, netMonthly: destNetMonthly, expensesMonthly: destExpensesMonthly, savingsMonthly: destSavingsMonthly, score: calculateScore(destSavingsMonthly) }
    };
  }, [grossSalary, homeCountry, destCountry]);

  // Format currency with standard styling, matching requested dot syntax for thousands.
  const fmt = (num: number) => {
    return '$' + Math.round(num).toLocaleString('de-DE');
  };

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Intro Section */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          Global remote strategy.
        </h2>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Configure your scenario to compare actual take-home pay, living standard differentials, and local tax footprints.
        </p>
      </section>

      {/* Configuration Panel */}
      <section className="bg-[#111] border border-neutral-800/80 rounded-2xl p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Input: Salary */}
          <div className="space-y-2 relative z-0">
            <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Annual Gross Salary (USD)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">$</span>
              <input
                type="text"
                value={grossSalaryInput ? Number(grossSalaryInput).toLocaleString('de-DE') : ''}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9]/g, '');
                  setGrossSalaryInput(val);
                }}
                placeholder="e.g. 100000"
                className="w-full bg-[#1a1a1a] border border-neutral-800 hover:border-neutral-700 focus:border-neutral-500 rounded-xl px-4 py-3 pl-8 text-neutral-100 placeholder-neutral-600 focus:outline-none transition-colors duration-200"
              />
            </div>
          </div>

          {/* Input: Home */}
          <div className="space-y-2 relative z-20">
            <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
              <Home className="w-4 h-4" />
              Current Base
            </label>
            <SearchableSelect
              options={countries}
              value={homeCtryId}
              onChange={setHomeCtryId}
              icon={<MapPin className="w-4 h-4" />}
            />
          </div>

          {/* Input: Target */}
          <div className="space-y-2 relative z-10">
            <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Target Destination
            </label>
            <SearchableSelect
              options={countries}
              value={destCtryId}
              onChange={setDestCtryId}
              icon={<Plane className="w-4 h-4" />}
            />
          </div>
        </div>
      </section>

      {/* Results Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-0">
        {/* Home Column */}
        <div className="bg-[#111] border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col h-full">
          <div className="flex items-center gap-3 border-b border-neutral-800/80 pb-6 mb-8">
            <span className="text-2xl">{homeCountry.flag}</span>
            <div>
              <h3 className="text-lg font-medium text-white">{homeCountry.name}</h3>
              <p className="text-sm text-neutral-500">Current situation</p>
            </div>
          </div>
          
          <div className="flex flex-col h-full space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-neutral-400 flex items-center gap-2"><Wallet className="w-4 h-4" /> Net Monthly income</span>
              <span className="text-xl font-medium text-white">{fmt(results.home.netMonthly)}</span>
            </div>
            
            <div className="flex justify-between items-baseline group">
              <span className="text-neutral-400 flex items-center gap-2"><Calculator className="w-4 h-4" /> Tax footprint</span>
              <span className="text-neutral-200">-{fmt(results.home.tax / 12)} / mo</span>
            </div>

            <div className="bg-[#1a1a1a] p-4 rounded-xl border border-neutral-800 flex-grow flex items-start">
              <p className="text-xs text-neutral-400 leading-relaxed flex gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-neutral-500" />
                <span>{homeCountry.taxDetails}</span>
              </p>
            </div>

            <div className="h-px bg-neutral-800/80 w-full" />

            <div className="space-y-4">
              <div className="text-sm font-medium text-neutral-500">Estimated monthly expenses</div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400 flex items-center gap-2"><Home className="w-4 h-4" /> Rent</span>
                  <span className="text-neutral-200">{fmt(homeCountry.costOfLiving.rent)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400 flex items-center gap-2"><Coffee className="w-4 h-4" /> Groceries</span>
                  <span className="text-neutral-200">{fmt(homeCountry.costOfLiving.groceries)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400 flex items-center gap-2"><Wifi className="w-4 h-4" /> Internet & Utils</span>
                  <span className="text-neutral-200">{fmt(homeCountry.costOfLiving.internet)}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-xl p-5 border border-neutral-800 flex justify-between items-center mt-auto">
              <span className="text-neutral-300 font-medium">Monthly Savings</span>
              <span className="text-2xl font-semibold text-white">{fmt(results.home.savingsMonthly)}</span>
            </div>
          </div>
        </div>

        {/* Destination Column */}
        <div className="bg-[#111] border border-neutral-800/80 rounded-2xl p-6 md:p-8 flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-1 bg-neutral-700/30" />
          
          <div className="flex items-center gap-3 border-b border-neutral-800/80 pb-6 mb-8">
            <span className="text-2xl">{destCountry.flag}</span>
            <div>
              <h3 className="text-lg font-medium text-white">{destCountry.name}</h3>
              <p className="text-sm text-neutral-500">Proposed relocation</p>
            </div>
          </div>

          <div className="flex flex-col h-full space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-neutral-400 flex items-center gap-2"><Wallet className="w-4 h-4" /> Net Monthly income</span>
              <span className="text-xl font-medium text-white">{fmt(results.dest.netMonthly)}</span>
            </div>
            
            <div className="flex justify-between items-baseline group">
              <span className="text-neutral-400 flex items-center gap-2"><Calculator className="w-4 h-4" /> Tax footprint</span>
              <span className="text-neutral-200">-{fmt(results.dest.tax / 12)} / mo</span>
            </div>

            <div className="bg-[#1a1a1a] p-4 rounded-xl border border-neutral-800 flex-grow flex items-start">
              <p className="text-xs text-neutral-400 leading-relaxed flex gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-neutral-500" />
                <span>{destCountry.taxDetails}</span>
              </p>
            </div>

            <div className="h-px bg-neutral-800/80 w-full" />

            <div className="space-y-4">
              <div className="text-sm font-medium text-neutral-500">Estimated monthly expenses</div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400 flex items-center gap-2"><Home className="w-4 h-4" /> Rent</span>
                  <span className="text-neutral-200">{fmt(destCountry.costOfLiving.rent)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400 flex items-center gap-2"><Coffee className="w-4 h-4" /> Groceries</span>
                  <span className="text-neutral-200">{fmt(destCountry.costOfLiving.groceries)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-400 flex items-center gap-2"><Wifi className="w-4 h-4" /> Internet & Utils</span>
                  <span className="text-neutral-200">{fmt(destCountry.costOfLiving.internet)}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#1a1a1a] rounded-xl p-5 border border-neutral-800 flex justify-between items-center mt-auto">
              <span className="text-neutral-300 font-medium">Monthly Savings</span>
              <span className="text-2xl font-semibold text-white">{fmt(results.dest.savingsMonthly)}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Summary Action */}
      <div className="bg-white text-black p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_0_40px_rgba(255,255,255,0.05)] relative z-0">
        <div>
          <h4 className="text-xl font-semibold mb-1">Impact Analysis</h4>
          <p className="text-black/70 text-sm">
            Moving from {homeCountry.name} to {destCountry.name} could 
            <span className="font-semibold px-1">
              {results.dest.savingsMonthly > results.home.savingsMonthly ? 'increase' : 'decrease'}
            </span> 
            your monthly discretionary savings by 
            <span className="font-semibold pl-1">
              {fmt(Math.abs(results.dest.savingsMonthly - results.home.savingsMonthly))}
            </span>.
          </p>
        </div>
        <Link 
          to="/visas" 
          className="px-6 py-3 rounded-xl bg-black text-white font-medium flex items-center gap-2 hover:bg-neutral-800 transition-colors whitespace-nowrap"
        >
          Explore Visas <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
