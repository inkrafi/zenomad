import { Compass, ArrowRight } from 'lucide-react';
import { countries } from '../data';
import { useSEO } from '../hooks/useSEO';

export function ExploreVisas() {
  useSEO({
    title: "Explore Digital Nomad Visas | Zenomad",
    description: "Discover dedicated digital nomad visa pathways, DNV requirements, and remote tax exemptions."
  });
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          Explore Digital Nomad Visas
        </h2>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Discover which countries offer specific legal pathways for remote workers and digital nomads.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {countries.slice(0, 15).map((country) => (
          <div key={country.id} className="bg-[#111] border border-neutral-800/80 rounded-2xl p-6 hover:border-neutral-700 transition-colors group flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <span className="text-3xl bg-neutral-900 rounded-xl p-2">{country.flag}</span>
              <Compass className="w-5 h-5 text-neutral-600 group-hover:text-blue-400 transition-colors" />
            </div>
            
            <h3 className="text-lg font-medium text-white mb-2">{country.name}</h3>
            <p className="text-sm text-neutral-400 mb-6 flex items-start gap-2 flex-grow">
              {country.taxDetails.length > 80 ? `${country.taxDetails.substring(0, 80)}...` : country.taxDetails}
            </p>
            
            <a 
              href={`https://www.google.com/search?q=${country.name}+digital+nomad+visa+official+site`} 
              target="_blank" 
              rel="noreferrer"
              className="mt-auto w-full bg-[#1a1a1a] border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-neutral-200 flex justify-between items-center group-hover:bg-neutral-800 transition-colors"
            >
              <span>View Requirements</span>
              <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
