export interface CountryData {
  id: string;
  name: string;
  flag: string;
  currency: string;
  calculateTax: (annualGross: number) => number;
  taxDetails: string;
  costOfLiving: {
    rent: number;
    groceries: number;
    internet: number;
  };
}

export const countries: CountryData[] = [
  {
    id: 'us', name: 'United States', flag: '🇺🇸', currency: 'USD',
    calculateTax: (gross: number) => {
      // Adjusted for ~14k standard deduction + approx progressive Federal + 7.65% FICA
      const taxable = Math.max(0, gross - 14600);
      let tax = gross * 0.0765; // FICA
      if (taxable <= 11600) tax += taxable * 0.10;
      else if (taxable <= 47150) tax += 1160 + (taxable - 11600) * 0.12;
      else if (taxable <= 100525) tax += 5426 + (taxable - 47150) * 0.22;
      else tax += 17168 + (taxable - 100525) * 0.24;
      return tax;
    },
    taxDetails: 'Includes Federal Progressive Tax (10% - 37%) and FICA (7.65%), assuming standard deduction.',
    costOfLiving: { rent: 2200, groceries: 500, internet: 70 },
  },
  {
    id: 'uk', name: 'United Kingdom', flag: '🇬🇧', currency: 'USD',
    calculateTax: (gross: number) => {
      // Personal allowance £12,570 (~$16k USD)
      const allowance = 16000;
      const taxable = Math.max(0, gross - allowance);
      if (taxable <= 48000) return taxable * 0.20;
      if (taxable <= 140000) return (48000 * 0.20) + (taxable - 48000) * 0.40;
      return (48000 * 0.20) + (92000 * 0.40) + (taxable - 140000) * 0.45;
    },
    taxDetails: 'Progressive tax (20% - 45%) with a ~$16k tax-free personal allowance.',
    costOfLiving: { rent: 2500, groceries: 400, internet: 50 },
  },
  {
    id: 'id-bali', name: 'Bali, Indonesia', flag: '🇮🇩', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: '0% Tax on foreign income. Digital Nomads on B211A/E33G (Remote Worker Visa) are legally untaxed on foreign-sourced earnings.',
    costOfLiving: { rent: 800, groceries: 300, internet: 40 },
  },
  {
    id: 'pt', name: 'Portugal', flag: '🇵🇹', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.35,
    taxDetails: 'Progressive rates up to 48%. NHR (Flat 20%) abolished in 2024 for most professions. Most nomads safely estimate 30-40% effective tax.',
    costOfLiving: { rent: 1400, groceries: 350, internet: 40 },
  },
  {
    id: 'es', name: 'Spain', flag: '🇪🇸', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.24,
    taxDetails: 'Flat 24% for Digital Nomads on the DNV framework for the first €600,000.',
    costOfLiving: { rent: 1300, groceries: 350, internet: 45 },
  },
  {
    id: 'ae-dubai', name: 'Dubai, UAE', flag: '🇦🇪', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: '0% Personal Income Tax. Nomad and freelance visas available.',
    costOfLiving: { rent: 2500, groceries: 500, internet: 100 },
  },
  {
    id: 'th', name: 'Thailand', flag: '🇹🇭', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: '0% Tax for Destination Thailand Visa (DTV) holders working for foreign clients (for up to 180 days/year).',
    costOfLiving: { rent: 650, groceries: 250, internet: 25 },
  },
  {
    id: 'mx', name: 'Mexico', flag: '🇲🇽', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Territorial advantage. Temporary Residents with strictly foreign-sourced income are legally not taxed in Mexico.',
    costOfLiving: { rent: 1000, groceries: 300, internet: 30 },
  },
  {
    id: 'my', name: 'Malaysia', flag: '🇲🇾', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'De-Rantau nomad visa allows foreign-sourced income entirely tax-free for up to 1 year.',
    costOfLiving: { rent: 700, groceries: 250, internet: 30 },
  },
  {
    id: 'hr', name: 'Croatia', flag: '🇭🇷', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Digital Nomad Visa holders are officially exempt from all Croatian income taxes (0%).',
    costOfLiving: { rent: 900, groceries: 350, internet: 35 },
  },
  {
    id: 'ee', name: 'Estonia', flag: '🇪🇪', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.20,
    taxDetails: 'Flat 20% personal income tax rate. Nomad visa holders must declare and pay tax after residing for 183 days.',
    costOfLiving: { rent: 900, groceries: 350, internet: 30 },
  },
  {
    id: 'cr', name: 'Costa Rica', flag: '🇨🇷', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Territorial tax system: Foreign-sourced income is 100% tax-free for digital nomads.',
    costOfLiving: { rent: 1200, groceries: 450, internet: 60 },
  },
  {
    id: 'gr', name: 'Greece', flag: '🇬🇷', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.15,
    taxDetails: '50% income tax exemption for 7 years for digital nomads. Results in roughly a 10-22% effective tax rate.',
    costOfLiving: { rent: 850, groceries: 350, internet: 40 },
  },
  {
    id: 'za', name: 'South Africa', flag: '🇿🇦', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Digital Nomads are generally exempt from local tax if staying less than 6 months implicitly, and full exemptions aim with the new visa.',
    costOfLiving: { rent: 900, groceries: 300, internet: 55 },
  },
  {
    id: 'co', name: 'Colombia', flag: '🇨🇴', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Digital Nomads are completely exempt from taxes during their 6-month stay if not classified as tax residents.',
    costOfLiving: { rent: 700, groceries: 250, internet: 25 },
  },
  {
    id: 'it', name: 'Italy', flag: '🇮🇹', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.15,
    taxDetails: 'New DNV aligns with Regime Inpatriati offering a massive 70-90% deductions, resulting in 5-20% effective tax in the South.',
    costOfLiving: { rent: 1300, groceries: 400, internet: 35 },
  },
  {
    id: 'vn', name: 'Vietnam', flag: '🇻🇳', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.20,
    taxDetails: 'Flat 20% tax on worldwide income for non-residents (usually <183 days), highly progressive for true residents.',
    costOfLiving: { rent: 550, groceries: 200, internet: 15 },
  },
  {
    id: 'tr', name: 'Turkey', flag: '🇹🇷', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.35,
    taxDetails: 'Progressive tax (15% - 40%). High tax burden; nomads must track their 183-day residency limit cautiously.',
    costOfLiving: { rent: 900, groceries: 300, internet: 20 },
  },
  {
    id: 'ph', name: 'Philippines', flag: '🇵🇭', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Territorial tax system. Non-resident aliens and temporary remote workers are untaxed on foreign-sourced earnings.',
    costOfLiving: { rent: 700, groceries: 250, internet: 40 },
  },
  {
    id: 'ar', name: 'Argentina', flag: '🇦🇷', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.35,
    taxDetails: 'Official progressive rates peak at 35%. While a nomad visa exists, many utilize the Monotributo or remain as tourists due to complex fiscal laws.',
    costOfLiving: { rent: 600, groceries: 250, internet: 25 },
  },
  {
    id: 'ge', name: 'Georgia', flag: '🇬🇪', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.01,
    taxDetails: 'Flat 1% tax on foreign revenue up to roughly ~150k USD for workers registered under the Individual Entrepreneur status.',
    costOfLiving: { rent: 800, groceries: 300, internet: 25 },
  },
  {
    id: 'ca', name: 'Canada', flag: '🇨🇦', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.30,
    taxDetails: 'Progressive Federal and Provincial taxes. Very solid overall tax burden (typically hovering around 30% average for common tech setups).',
    costOfLiving: { rent: 2100, groceries: 500, internet: 65 },
  },
  {
    id: 'au', name: 'Australia', flag: '🇦🇺', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.325,
    taxDetails: 'Foreign residents and non-domiciled workers typically pay a strict 32.5% on their first taxable dollar globally.',
    costOfLiving: { rent: 2200, groceries: 500, internet: 70 },
  },
  {
    id: 'jp', name: 'Japan', flag: '🇯🇵', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'NEW: The 6-month digital nomad visa strictly exempts your foreign-sourced income from Japanese taxation.',
    costOfLiving: { rent: 1100, groceries: 400, internet: 45 },
  },
  {
    id: 'sg', name: 'Singapore', flag: '🇸🇬', currency: 'USD',
    calculateTax: (gross: number) => gross <= 20000 ? 0 : (gross * 0.15),
    taxDetails: 'Progressive capped at 24% for high earners. Extremely competitive effective tax rate averaging ~10-15%.',
    costOfLiving: { rent: 3200, groceries: 500, internet: 40 },
  },
  {
    id: 'tw', name: 'Taiwan', flag: '🇹🇼', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.18,
    taxDetails: 'Non-residents generally pay a flat 18% on local income. Specific visas (like Gold Card) provide substantial tax ceilings.',
    costOfLiving: { rent: 900, groceries: 350, internet: 25 },
  },
  {
    id: 'mt', name: 'Malta', flag: '🇲🇹', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Exactly 0% tax on foreign sourced income actively kept outside of Malta under the official Nomad Residence Permit.',
    costOfLiving: { rent: 1300, groceries: 400, internet: 40 },
  },
  {
    id: 'cy', name: 'Cyprus', flag: '🇨🇾', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.125,
    taxDetails: 'Non-dom regime delivers massive exemptions. Foreign corporate dividends effectively 0%, income often taxed around 12.5%.',
    costOfLiving: { rent: 1200, groceries: 400, internet: 45 },
  },
  {
    id: 'me', name: 'Montenegro', flag: '🇲🇪', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.15,
    taxDetails: 'Very advantageous flat/progressive rates capped heavily around 15%, making it a supreme European tax haven for freelancers.',
    costOfLiving: { rent: 800, groceries: 350, internet: 30 },
  },
  {
    id: 'mu', name: 'Mauritius', flag: '🇲🇺', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Premium Visa essentially permits you 0% tax on all foreign income provided it is not remitted into local Mauritian bank accounts.',
    costOfLiving: { rent: 1000, groceries: 400, internet: 50 },
  },
  {
    id: 'bg', name: 'Bulgaria', flag: '🇧🇬', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.10,
    taxDetails: 'Pure flat 10% income tax across the board. The lowest unconditional tax framework in the entire European Union.',
    costOfLiving: { rent: 650, groceries: 300, internet: 20 },
  },
  {
    id: 'ro', name: 'Romania', flag: '🇷🇴', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.10,
    taxDetails: 'Flat 10% income tax, with micro-company structures dropping it as low as 1-3%. The DNV mandates high minimum income to qualify.',
    costOfLiving: { rent: 700, groceries: 300, internet: 20 },
  },
  {
    id: 'bb', name: 'Barbados', flag: '🇧🇧', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'The coveted Welcome Stamp visa dictates strictly zero local income tax on any global foreign revenues.',
    costOfLiving: { rent: 2000, groceries: 600, internet: 80 },
  },
  {
    id: 'ag', name: 'Antigua and Barbuda', flag: '🇦🇬', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'The Digital Nomad Residence directly bestows exactly 0% tax on remote workers personal income natively.',
    costOfLiving: { rent: 1800, groceries: 550, internet: 75 },
  },
  {
    id: 'bh', name: 'Bahamas', flag: '🇧🇸', currency: 'USD',
    calculateTax: () => 0,
    taxDetails: 'Structurally, no income tax exists natively in the Bahamas. Extended Travel schemes confirm you operate entirely tax-free.',
    costOfLiving: { rent: 2500, groceries: 700, internet: 90 },
  },
  {
    id: 'de', name: 'Germany', flag: '🇩🇪', currency: 'USD',
    calculateTax: (gross: number) => {
      if (gross <= 11604) return 0;
      if (gross <= 62810) return (gross - 11604) * 0.24;
      if (gross <= 277826) return 12285 + (gross - 62810) * 0.42;
      return 102591 + (gross - 277826) * 0.45;
    },
    taxDetails: 'Notorious progressive rates (14% - 45%). Additionally, mandatory public health + pension (social secure) contributions significantly bloat the footprint.',
    costOfLiving: { rent: 1500, groceries: 400, internet: 45 },
  },
  {
    id: 'in', name: 'India', flag: '🇮🇳', currency: 'USD',
    calculateTax: (gross: number) => {
      if (gross <= 8400) return 0;
      return gross * 0.20;
    },
    taxDetails: 'Under the new tax regime, incomes below ~8.4k USD are essentially rebate-free; above that scales progressively to 30% without steep exemptions.',
    costOfLiving: { rent: 600, groceries: 200, internet: 15 },
  },
  {
    id: 'ch', name: 'Switzerland', flag: '🇨🇭', currency: 'USD',
    calculateTax: (gross: number) => gross * 0.20,
    taxDetails: 'Taxes operate on heavy federal, cantonal, and communal splits. Depending on canton (e.g., Zug), you see surprisingly low effective rates like 15-20%.',
    costOfLiving: { rent: 2800, groceries: 750, internet: 70 },
  }
].sort((a, b) => a.name.localeCompare(b.name));
