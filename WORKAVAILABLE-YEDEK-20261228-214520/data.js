const EUROPEAN_COUNTRIES = [
  { code: "DE", name: "Germany", currency: "€", rate: 1 },
  { code: "GB", name: "United Kingdom", currency: "£", rate: 0.85 },
  { code: "FR", name: "France", currency: "€", rate: 1 },
  { code: "NL", name: "Netherlands", currency: "€", rate: 1 },
  { code: "CH", name: "Switzerland", currency: "CHF", rate: 0.95 },
  { code: "AT", name: "Austria", currency: "€", rate: 1 },
  { code: "BE", name: "Belgium", currency: "€", rate: 1 },
  { code: "IT", name: "Italy", currency: "€", rate: 1 },
  { code: "ES", name: "Spain", currency: "€", rate: 1 },
  { code: "SE", name: "Sweden", currency: "SEK", rate: 11.4 },
  { code: "PL", name: "Poland", currency: "PLN", rate: 4.3 },
  { code: "IE", name: "Ireland", currency: "€", rate: 1 },
  { code: "NO", name: "Norway", currency: "NOK", rate: 11.6 },
  { code: "DK", name: "Denmark", currency: "DKK", rate: 7.45 },
  { code: "PT", name: "Portugal", currency: "€", rate: 1 },
  { code: "GR", name: "Greece", currency: "€", rate: 1 },
  { code: "FI", name: "Finland", currency: "€", rate: 1 },
  { code: "CZ", name: "Czech Republic", currency: "CZK", rate: 25.2 },
  { code: "RO", name: "Romania", currency: "RON", rate: 4.98 },
  { code: "BG", name: "Bulgaria", currency: "€", rate: 1 },
  { code: "LU", name: "Luxembourg", currency: "€", rate: 1 },
  { code: "HR", name: "Croatia", currency: "€", rate: 1 },
  { code: "SK", name: "Slovakia", currency: "€", rate: 1 },
  { code: "SI", name: "Slovenia", currency: "€", rate: 1 },
  { code: "EE", name: "Estonia", currency: "€", rate: 1 },
  { code: "LV", name: "Latvia", currency: "€", rate: 1 },
  { code: "LT", name: "Lithuania", currency: "€", rate: 1 },
  { code: "MT", name: "Malta", currency: "€", rate: 1 },
  { code: "CY", name: "Cyprus", currency: "€", rate: 1 },
  { code: "US", name: "United States", currency: "$", rate: 1.08 },
  { code: "CA", name: "Canada", currency: "CA$", rate: 1.35 },
  { code: "AU", name: "Australia", currency: "A$", rate: 1.65 },
  { code: "JP", name: "Japan", currency: "¥", rate: 165.0 },
  { code: "CN", name: "China", currency: "CN¥", rate: 7.85 },
  { code: "EC", name: "Ecuador", currency: "$", rate: 1.08 },
  { code: "MX", name: "Mexico", currency: "MX$", rate: 21.5 },
  { code: "BR", name: "Brazil", currency: "R$", rate: 5.45 },
  { code: "ME", name: "Montenegro", currency: "€", rate: 1 }
];

const TRADE_CATEGORIES = [
  { id: "paint-interior", name: "Painting & Decorating (Interior)", category: "Interior" },
  { id: "paint-exterior", name: "Painting & Decorating (Exterior)", category: "Exterior" },
  { id: "full-renovation", name: "Full Home Renovation & Remodeling", category: "Renovation" },
  { id: "tiling", name: "Tiling & Porcelain Ceramic Installation", category: "Tile" },
  { id: "plastering", name: "Plastering & Stucco Finishing", category: "Plaster" },
  { id: "insulation", name: "Thermal Insulation & Facade Cladding (ETICS)", category: "Insulation" },
  { id: "roof", name: "Roof Repair & Roof Retiling", category: "Roofing" },
  { id: "flooring", name: "Parquet & Hardwood Flooring Installation", category: "Flooring" },
  { id: "drywall", name: "Suspended Ceiling & Drywall Mounting", category: "Drywall" },
  { id: "molding", name: "Crown Molding & Decorative Cornice Work", category: "Molding" },
  { id: "pool-construction", name: "Swimming Pool Construction", category: "Pool" },
  { id: "pool-tiling", name: "Pool Ceramic & Mosaic Tiling", category: "PoolTile" },
  { id: "landscaping", name: "Landscaping & Garden Design", category: "Garden" },
  { id: "hvac", name: "Heat Pump, Solar & HVAC Installation", category: "HVAC" },
  { id: "plumbing", name: "Plumbing & Bathroom Fitting", category: "Plumbing" },
  { id: "electrical", name: "Electrical & Smart Home Wiring", category: "Electrical" },
  { id: "automotive", name: "Automotive Repair & Diagnostics", category: "Auto" },
  { id: "real-estate", name: "Real Estate Inspection & Property Management", category: "RealEstate" }
];

const NAME_POOLS = {
  DE: { first: ["Hans","Klaus","Jürgen","Wolfgang","Dieter","Petra","Sabine","Michael","Andreas","Stefan"], last: ["Müller","Schmidt","Schneider","Fischer","Weber","Meyer","Wagner","Becker"] },
  GB: { first: ["James","Michael","John","William","David","Emily","Sarah","Jessica","Robert"], last: ["Smith","Johnson","Williams","Brown","Jones","Miller","Davis","Wilson"] },
  DEFAULT: { first: ["Alex","Maria","Lucas","Elena","David","Sofia","Daniel","Laura","Marco","Anna"], last: ["Miller","Silva","Rossi","Novak","Horvat","Kowalski","Jensen","Lind"] }
};

const GEO_DATA = {
  DE: { cities: ["Berlin","Munich","Hamburg","Cologne","Frankfurt","Stuttgart"] },
  GB: { cities: ["London","Manchester","Birmingham","Leeds","Glasgow","Bristol"] },
  FR: { cities: ["Paris","Lyon","Marseille","Toulouse","Nice","Bordeaux"] },
  US: { cities: ["New York","Los Angeles","Chicago","Houston","Miami"] }
};

function formatPrice(eurAmount, countryCode) {
  const country = EUROPEAN_COUNTRIES.find(c => c.code === countryCode) || EUROPEAN_COUNTRIES[0];
  return country.currency + Math.round(eurAmount * country.rate).toLocaleString();
}

function getClientName(countryCode, tradeIndex, listingIndex) {
  const pool = NAME_POOLS[countryCode] || NAME_POOLS.DEFAULT;
  const f = pool.first[(tradeIndex * 1000 + listingIndex) % pool.first.length];
  const l = pool.last[(listingIndex * 7 + 3) % pool.last.length];
  return f + " " + l;
}

window.EUROPEAN_COUNTRIES = EUROPEAN_COUNTRIES;
window.TRADE_CATEGORIES = TRADE_CATEGORIES;
window.GEO_DATA = GEO_DATA;
window.formatPrice = formatPrice;
window.getClientName = getClientName;
