import { useState } from 'react';
import { Info, Calculator, Globe, Search } from 'lucide-react';
import { countries } from '../data';
import { useSEO } from '../hooks/useSEO';

export function TaxGuide() {
  const [searchTerm, setSearchTerm] = useState('');

  useSEO({
    title: "Global Tax Guide | Zenomad",
    description: "Search comprehensive tax data across the 35+ top digital nomad countries globally."
  });

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.taxDetails.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          Global Tax Overview
        </h2>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Understanding your tax obligations is critical. Below is a summary of the tax systems for popular nomad destinations. 
        </p>
      </section>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by country or keywords..." 
          className="w-full bg-[#111] border border-neutral-800 focus:border-neutral-500 rounded-2xl px-4 py-4 pl-12 text-white placeholder-neutral-500 focus:outline-none transition-colors duration-200"
        />
      </div>

      <div className="bg-[#111] border border-neutral-800/80 rounded-2xl overflow-hidden">
        {filteredCountries.length === 0 ? (
          <div className="p-12 text-center text-neutral-500">
            No countries found matching "{searchTerm}"
          </div>
        ) : (
          <div className="divide-y divide-neutral-800">
            {filteredCountries.map((country) => (
              <div key={country.id} className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between hover:bg-[#151515] transition-colors">
                <div className="flex items-start gap-4 flex-1">
                  <span className="text-3xl">{country.flag}</span>
                  <div className="space-y-1">
                    <h3 className="text-lg font-medium text-white">{country.name}</h3>
                    <div className="flex items-start gap-2 text-sm text-neutral-400 max-w-xl">
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-neutral-500" />
                      <span>{country.taxDetails}</span>
                    </div>
                  </div>
                </div>
                <div className="shrink-0 bg-[#1a1a1a] border border-neutral-800 rounded-lg px-4 py-2 text-sm text-neutral-300">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-neutral-500" />
                    Estimated: {((country.calculateTax(100000) / 100000) * 100).toFixed(1)}% (at c. 100k gross)
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center max-w-3xl mx-auto flex items-center gap-4 justify-center text-sm text-neutral-400">
        <Globe className="w-5 h-5" />
        <p>Disclaimer: This guide is for illustrative purposes only. Tax laws are subject to change. Consult a local tax professional.</p>
      </div>
    </div>
  );
}
