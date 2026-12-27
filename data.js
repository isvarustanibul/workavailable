// CANLI_SITE - EuroMaster Pro Data Layer
// All code: 100% English, Zero Turkish
// Brand: WorkAvailable FindYourPro

// -----------------------------------------------------------------------------
// EUROPEAN COUNTRIES - 38 countries total
// Base currency: EUR (1 EUR = X units of foreign currency)
// -----------------------------------------------------------------------------

const EUROPEAN_COUNTRIES = [
  // Germany (DE) through Montenegro (ME) - European core
  { code: "DE", name: "Germany", lang: "en", currency: "€", currencyCode: "EUR", dial: "+49", rate: 1 },
  { code: "GB", name: "United Kingdom", lang: "en", currency: "£", currencyCode: "GBP", dial: "+44", rate: 0.85 },
  { code: "FR", name: "France", lang: "en", currency: "€", currencyCode: "EUR", dial: "+33", rate: 1 },
  { code: "NL", name: "Netherlands", lang: "en", currency: "€", currencyCode: "EUR", dial: "+31", rate: 1 },
  { code: "CH", name: "Switzerland", lang: "en", currency: "CHF", currencyCode: "CHF", dial: "+41", rate: 0.95 },
  { code: "AT", name: "Austria", lang: "en", currency: "€", currencyCode: "EUR", dial: "+43", rate: 1 },
  { code: "BE", name: "Belgium", lang: "en", currency: "€", currencyCode: "EUR", dial: "+32", rate: 1 },
  { code: "IT", name: "Italy", lang: "en", currency: "€", currencyCode: "EUR", dial: "+39", rate: 1 },
  { code: "ES", name: "Spain", lang: "en", currency: "€", currencyCode: "EUR", dial: "+34", rate: 1 },
  { code: "SE", name: "Sweden", lang: "en", currency: "SEK", currencyCode: "SEK", dial: "+46", rate: 11.4 },
  { code: "PL", name: "Poland", lang: "en", currency: "PLN", currencyCode: "PLN", dial: "+48", rate: 4.3 },
  { code: "IE", name: "Ireland", lang: "en", currency: "€", currencyCode: "EUR", dial: "+353", rate: 1 },
  { code: "NO", name: "Norway", lang: "en", currency: "NOK", currencyCode: "NOK", dial: "+47", rate: 11.6 },
  { code: "DK", name: "Denmark", lang: "en", currency: "DKK", currencyCode: "DKK", dial: "+45", rate: 7.45 },
  { code: "PT", name: "Portugal", lang: "en", currency: "€", currencyCode: "EUR", dial: "+351", rate: 1 },
  { code: "GR", name: "Greece", lang: "en", currency: "€", currencyCode: "EUR", dial: "+30", rate: 1 },
  { code: "FI", name: "Finland", lang: "en", currency: "€", currencyCode: "EUR", dial: "+358", rate: 1 },
  { code: "CZ", name: "Czech Republic", lang: "en", currency: "CZK", currencyCode: "CZK", dial: "+420", rate: 25.2 },
  { code: "RO", name: "Romania", lang: "en", currency: "RON", currencyCode: "RON", dial: "+40", rate: 4.98 },
  { code: "BG", name: "Bulgaria", lang: "en", currency: "€", currencyCode: "EUR", dial: "+359", rate: 1 },
  { code: "LU", name: "Luxembourg", lang: "en", currency: "€", currencyCode: "EUR", dial: "+352", rate: 1 },
  { code: "HR", name: "Croatia", lang: "en", currency: "€", currencyCode: "EUR", dial: "+385", rate: 1 },
  { code: "SK", name: "Slovakia", lang: "en", currency: "€", currencyCode: "EUR", dial: "+421", rate: 1 },
  { code: "SI", name: "Slovenia", lang: "en", currency: "€", currencyCode: "EUR", dial: "+386", rate: 1 },
  { code: "EE", name: "Estonia", lang: "en", currency: "€", currencyCode: "EUR", dial: "+372", rate: 1 },
  { code: "LV", name: "Latvia", lang: "en", currency: "€", currencyCode: "EUR", dial: "+371", rate: 1 },
  { code: "LT", name: "Lithuania", lang: "en", currency: "€", currencyCode: "EUR", dial: "+370", rate: 1 },
  { code: "MT", name: "Malta", lang: "en", currency: "€", currencyCode: "EUR", dial: "+356", rate: 1 },
  { code: "CY", name: "Cyprus", lang: "en", currency: "€", currencyCode: "EUR", dial: "+357", rate: 1 },
  // Global countries (6 additional)
  { code: "US", name: "United States", lang: "en", currency: "$", currencyCode: "USD", dial: "+1", rate: 1.08 },
  { code: "CA", name: "Canada", lang: "en", currency: "CA$", currencyCode: "CAD", dial: "+1", rate: 1.35 },
  { code: "AU", name: "Australia", lang: "en", currency: "A$", currencyCode: "AUD", dial: "+61", rate: 1.65 },
  { code: "JP", name: "Japan", lang: "en", currency: "¥", currencyCode: "JPY", dial: "+81", rate: 165.0 },
  { code: "CN", name: "China", lang: "en", currency: "CN¥", currencyCode: "CNY", dial: "+86", rate: 7.85 },
  { code: "EC", name: "Ecuador", lang: "es", currency: "$", currencyCode: "USD", dial: "+593", rate: 1.08 },
  { code: "MX", name: "Mexico", lang: "es", currency: "MX$", currencyCode: "MXN", dial: "+52", rate: 21.5 },
  { code: "BR", name: "Brazil", lang: "en", currency: "R$", currencyCode: "BRL", dial: "+55", rate: 5.45 },
  { code: "ME", name: "Montenegro", lang: "en", currency: "€", currencyCode: "EUR", dial: "+382", rate: 1 }
];

// -----------------------------------------------------------------------------
// CEO Pricing & Bonus Configuration (Base EUR)
// -----------------------------------------------------------------------------

const DEFAULT_PRICING_CONFIG = {
  fees: {
    Construction: 5,
    Automotive: 3,
    RealEstate: 6,
    HomeServices: 2
  },
  maxQuotesPerJob: 50,
  proWelcomeBonusEur: 250,
  clientWelcomeBonusEur: 10,
  defaultStartingCreditEur: 500,
  fxRates: {
    EUR: 1,
    GBP: 0.85,
    CHF: 0.95,
    SEK: 11.4,
    PLN: 4.3,
    NOK: 11.6,
    DKK: 7.45,
    JPY: 165.0,
    CNY: 7.85,
    MXN: 21.5,
    BRL: 5.45
  },
  // B2B Credit Line Contract Terms (6 languages)
  b2bCreditContracts: {
    en: {
      title: "B2B Credit Agreement",
      gracePeriod: "30-Day Grace Period",
      planA: "1-Month Deferred — Full Settlement in 1 Payment (Due 30 days after grant)",
      planB: "1-Month Deferred — 4 Monthly Installments (1st installment due after 30-day grace period)",
      corporateNovation: "UK Corporate Novation: Upon UK company registration, automatic novation applies with Company Name, Companies House Number, and Invoice Start Date.",
      installmentPreview: "Grace Period: 30 Days (€0 due today) -> Payment 1: €{amount} on {date1}, Payment 2: €{amount} on {date2}, Payment 3: €{amount} on {date3}, Payment 4: €{amount} on {date4}",
      signatureRequired: "Electronic signature required. SHA-256 hash + IP + timestamp audit trail.",
      verification: "Verification seal generated upon signature."
    },
    de: {
      title: "B2B Kreditvereinbarung",
      gracePeriod: "30-Tage Frist",
      planA: "1-Monatisch Vertagt — volle Begleichung in 1 Zahlung (fällig 30 Tage nach Genehmigung)",
      planB: "1-Monatisch Vertagt — 4 Monatsraten (erste Rate fällig nach 30-tägiger Frist)",
      corporateNovation: "UK Corporate Novation: Bei UK-Unternehmensanmeldung gilt automatisch Novation mit Firmennamen, Companies House Nummer und Rechnungsstartdatum.",
      installmentPreview: "Frist: 30 Tage (heute kein € fällig) -> Rate 1: €{amount} am {date1}, Rate 2: €{amount} am {date2}, Rate 3: €{amount} am {date3}, Rate 4: €{amount} am {date4}",
      signatureRequired: "Elektronische Signatur erforderlich. SHA-256 Hash + IP + Zeitstempel Prüfprotokoll.",
      verification: "Überprüfungssiegel bei Signatur generiert."
    },
    fr: {
      title: "Contrat de crédit d'entreprise",
      gracePeriod: "Période de grâce de 30 jours",
      planA: "1-Mois Reporté — Règlement intégral en 1 paiement (à échéance 30 jours après octroi)",
      planB: "1-Mois Reporté — 4 mensualités (première échéance après la période de grâce de 30 jours)",
      corporateNovation: "UK Corporate Novation: À l'enregistrement d'une entreprise UK, novation automatique avec raison sociale, numéro Companies House et date de début de facturation.",
      installmentPreview: "Période de grâce: 30 jours (€0 due aujourd'hui) -> Échéance 1: €{amount} le {date1}, Échéance 2: €{amount} le {date2}, Échéance 3: €{amount} le {date3}, Échéance 4: €{amount} le {date4}",
      signatureRequired: "Signature électronique requise. Traçage SHA-256 + IP + horodatage.",
      verification: "Sceau de vérification généré upon signature."
    },
    nl: {
      title: "B2B Kredietovereenkomst",
      gracePeriod: "30-Dagen Vrijstelling",
      planA: "1-Months Vertraagd — Volledige Betaling in 1 Betaling (Vervaldatum 30 dagen na toewijzing)",
      planB: "1-Months Vertraagd — 4 Maandelijkse Betalingen (eerste betaling na 30-daagse vrijstelling)",
      corporateNovation: "UK Corporate Novation: Bij UK-bedrijfsregistratie geldt automatisch Novation met Company Name, Companies House Nummer en Factuur Start Datum.",
      installmentPreview: "Vrijstellingsperiode: 30 dagen (€0 vandaag verschuldigd) -> Betaling 1: €{amount} op {date1}, Betaling 2: €{amount} op {date2}, Betaling 3: €{amount} op {date3}, Betaling 4: €{amount} op {date4}",
      signatureRequired: "Elektronische handtekening vereist. SHA-256 hash + IP + tijdstempel audittrail.",
      verification: "Controlezegel gegen handtekening gegenwoordig."
    },
    it: {
      title: "Accordo di credito B2B",
      gracePeriod: "Periodo di Grazia di 30 Giorni",
      planA: "1-Mese Accantonato - Riscatto Totale in 1 Pagamento (Scaduto 30 giorni dopo l'assegnazione)",
      planB: "1-Mese Accantonato - 4 Rate Mensili (prima rata scaduta dopo il periodo di grazia di 30 giorni)",
      corporateNovation: "UK Corporate Novation: Al momento della registrazione di una società UK, novazione automatica con Ragione Sociale, Numero Companies House e Data Inizio Fatturazione.",
      installmentPreview: "Periodo di grazia: 30 giorni (€0 oggi scaduto) -> Pagamento 1: €{amount} il {date1}, Pagamento 2: €{amount} il {date2}, Pagamento 3: €{amount} il {date3}, Pagamento 4: €{amount} il {date4}",
      signatureRequired: "Firma elettronica richiesta. Hash SHA-256 + IP + timestamp registro delle firme.",
      verification: "Sigillo di verifica generato alla firma."
    },
    es: {
      title: "Acuerdo B2B de Crédito",
      gracePeriod: "Período de Gracia de 30 Días",
      planA: "1-Mes Diferido — Pago Único Total (Vencimiento 30 días después de la concesión)",
      planB: "1-Mes Diferido — 4 Cuotas Mensuales (la primera cuota después del período de gracia de 30 días)",
      corporateNovation: "UK Corporate Novation: Al registrarse una empresa UK, novación automática con Nombre Empresarial, Número Companies House y Fecha de Inicio de Facturación.",
      installmentPreview: "Período de gracia: 30 días (€0 hoy vencido) -> Pago 1: €{amount} en {date1}, Pago 2: €{amount} en {date2}, Pago 3: €{amount} en {date3}, Pago 4: €{amount} en {date4}",
      signatureRequired: "Firma electrónica requerida. Hash SHA-256 + IP + marca de tiempo registro de auditoría.",
      verification: "Sello de verificación generado al firmar."
    }
  }
};

// -----------------------------------------------------------------------------
// 17 CONSTRUCTION & HOME TRADE CATEGORIES
// Multilingual labels: en, de, fr, es, it
// -----------------------------------------------------------------------------

const TRADE_CATEGORIES = [
  { id: "paint-interior", name: "Painting & Decorating (Interior)", category: "Interior", languages: { en: "Interior Painting", de: "Innenanstrich", fr: "Peinture intérieure", es: "Pintura interior", it: "Pittura interna" } },
  { id: "paint-exterior", name: "Painting & Decorating (Exterior)", category: "Exterior", languages: { en: "Exterior Painting", de: "Außenanstrich", fr: "Peinture extérieure", es: "Pintura exterior", it: "Pittura esterna" } },
  { id: "full-renovation", name: "Full Home Renovation & Remodeling", category: "Renovation", languages: { en: "Full Home Renovation", de: "Volle Renovierung", fr: "Rénovation complète", es: "Renovación completa", it: "Ristrutturazione completa" } },
  { id: "tiling", name: "Tiling & Porcelain Ceramic Installation", category: "Tile", languages: { en: "Tiling", de: "Fliesenverlegung", fr: "Carrelage", es: "Instalación de baldosas", it: "Posatura di piastrelle" } },
  { id: "plastering", name: "Plastering & Stucco Finishing", category: "Plaster", languages: { en: "Plastering", de: "Verputz", fr: "Enduit", es: "Yeso", it: "Intonaco" } },
  { id: "insulation", name: "Thermal Insulation & Facade Cladding (ETICS)", category: "Insulation", languages: { en: "Insulation", de: "Dämmung", fr: "Isolation thermique", es: "Aislamiento térmico", it: "Isolamento termico" } },
  { id: "roof", name: "Roof Repair & Roof Retiling", category: "Roofing", languages: { en: "Roofing", de: "Dachdeckung", fr: "Rénovation de toiture", es: "Reparación de tejado", it: "Copertura del tetto" } },
  { id: "flooring", name: "Parquet & Hardwood Flooring Installation", category: "Flooring", languages: { en: "Flooring", de: "Bodenbelag", fr: "Parquet", es: "Suelos de madera", it: "Pavimentazione parquet" } },
  { id: "drywall", name: "Suspended Ceiling & Drywall (Gypsum Board) Mounting", category: "Drywall", languages: { en: "Drywall", de: "Trockenbau", fr: "Placo", es: "Pladur", it: "Cartongesso" } },
  { id: "molding", name: "Crown Molding & Decorative Cornice Work", category: "Molding", languages: { en: "Molding", de: "Leistenarbeit", fr: "Moulures", es: "Molduras", it: "Cornici decorative" } },
  { id: "pool-construction", name: "Swimming Pool Construction", category: "Pool", languages: { en: "Pool Construction", de: "Poolverbau", fr: "Construction piscine", es: "Construcción piscina", it: "Costruzione piscina" } },
  { id: "pool-tiling", name: "Pool Ceramic & Mosaic Tiling", category: "PoolTile", languages: { en: "Pool Tiling", de: "Pool Fliesen", fr: "Carrelage piscine", es: "Azulejo piscina", it: "Piscina piastrelle" } },
  { id: "landscaping", name: "Landscaping & Garden Design", category: "Garden", languages: { en: "Landscaping", de: "Gartengestaltung", fr: "Aménagement paysager", es: "Diseño de jardín", it: "Giardinaggio" } },
  { id: "hvac", name: "Heat Pump, Solar & HVAC Installation", category: "HVAC", languages: { en: "HVAC", de: "Wärmepumpe/Solar", fr: "Pompe à chaleur/Solar", es: "Bombas de calor/Solar", it: "Pompa di calore/Solar" } },
  { id: "plumbing", name: "Plumbing & Bathroom Fitting", category: "Plumbing", languages: { en: "Plumbing", de: "Sanitär", fr: "Plomberie", es: "Fontanería", it: "Idraulica" } },
  { id: "electrical", name: "Electrical & Smart Home Wiring", category: "Electrical", languages: { en: "Electrical", de: "Elektro", fr: "Électrique", es: "Eléctrico", it: "Elettrico" } },
  { id: "automotive", name: "Automotive Repair & Diagnostics", category: "Auto", languages: { en: "Automotive", de: "Kfz-Reparatur", fr: "Réparation automobile", es: "Reparación automotriz", it: "Riassunto automobilistico" } },
  { id: "real-estate", name: "Real Estate Inspection & Property Management", category: "RealEstate", languages: { en: "Real Estate", de: "Immobilien", fr: "Immobilier", es: "Inmobiliario", it: "Immobiliare" } }
];

// -----------------------------------------------------------------------------
// AUTHENTIC NAME POOLS - All 38 countries with culture-matched names
// Deterministic generation: (tradeIndex * 1000 + listingIndex) % first.length
// -----------------------------------------------------------------------------

const FOREIGN_NAME_POOLS = {
  DE: { first: ["Hans","Klaus","Jürgen","Wolfgang","Dieter","Petra","Sabine","Michael","Andreas","Stefan","Maria","Thomas","Monika","Uwe","Frank"], last: ["Müller","Schmidt","Schneider","Fischer","Weber","Meyer","Wagner","Becker","Schulz","Hoffmann","Schäfer","Koch","Bauer","Richter","Klein"] },
  GB: { first: ["James","Michael","John","William","David","Emily","Sarah","Jessica","Robert","Christopher","Ashley","Daniel"], last: ["Smith","Johnson","Williams","Brown","Jones","Miller","Davis","Wilson","Anderson","Taylor","Thomas","Martinez"] },
  FR: { first: ["Jean","Pierre","Michel","Marie","Sophie","Julien","Camille","Antoine","Élodie","Nicolas","Claire","Laurent","Louis","Hugo","Lucas","Emma","Léa","Chloé","Manon","Sarah","Inès","Jade","Nathan","Gabriel","Arthur","Marco","Giulia","Alessandro","Francesca","Luca","Matteo","Sofia"], last: ["Martin","Bernard","Dubois","Thomas","Robert","Richard","Petit","Durand","Leroy","Moreau","Simon","Laurent","Michel","Garcia","David","Bertrand","Roux","Vincent","Fournier","Morel","Girard","Andre","Lefebvre","Mercier","Dupont","Lambert","Bonnet","Francois","Martinez","Rossi","Russo","Ferrari","Esposito","Bianchi","Romano"] },
  NL: { first: ["Jan","Pieter","Willem","Emma","Sanne","Daan","Thomas","Fleur","Bram","Sophie","Tim","Julia"], last: ["De Jong","Jansen","De Vries","Van den Berg","Van Dijk","Bakker","Visser","Smit","Meijer","Mulder","Bos","Vos"] },
  IE: { first: ["Seán","Liam","Conor","Aoife","Niamh","Cian","Oisín","Siobhán","Patrick","Fiona","Declan","Orla"], last: ["Murphy","O'Brien","Kelly","Ryan","Byrne","Walsh","O'Connor","McCarthy","Doyle","Gallagher","Kennedy","Lynch"] },
  ES: { first: ["José","Antonio","Manuel","María","Javier","Carlos","Laura","Ana","Sergio","Marta","Pablo","Lucía"], last: ["García","Rodríguez","Martínez","López","González","Pérez","Sánchez","Ramírez","Torres","Flores","Romero","Navarro"] },
  IT: { first: ["Marco","Giuseppe","Luca","Alessandro","Matteo","Giulia","Francesca","Chiara","Stefano","Lorenzo","Davide","Sofia","Antonio","Paolo","Giorgio","Andrea","Simone","Federico","Riccardo","Elena","Valentina","Martina","Alessia","Sara","Roberto","Fabio","Michele","Daniele","Vincenzo","Salvatore","Emanuele","Nicola"], last: ["Rossi","Russo","Ferrari","Esposito","Bianchi","Romano","Colombo","Ricci","Marino","Greco","Bruno","Gallo","Conti","De Luca","Mancini","Costa","Giordano","Rizzo","Lombardi","Moretti","Barbieri","Fontana","Santoro","Mariani","Rinaldi","Caruso","Ferrara","Galli","Martini","Leone"] },
  SE: { first: ["Carl","Lars","Anders","Kent","Krister","Göran","Björn","Ulf","Stefan","Peter","Katarina","Johanna"], last: [" Johansson"," Andersson"," Karlsson"," Nilsson"," Ekström"," Lindqvist"," Peterson"," Sjödin"," Nilsson"," Carlsson"," Lindberg"," Wahlqvist"] },
  PL: { first: ["Jan","Andrzej","Adam","Michał","Piotr","Pawel","Krystian","Marek","Tomasz","Robert"," Krzysztof","Adam"], last: ["Nowak","Kowalski","Wiśniewski","Wójcik","Dąbrowski","Kowalczyk","Zając","Masły","Szymański","Woźniak","Kowal","Lewandowski"] },
  NO: { first: ["Ola","Kari","Vegard","Espen","Terje","Pål","Henrik","Marte","Kristian","Magnus","Ida","Sigrun"], last: ["Olsen","Hansen","Larsen","Haugen","Kristiansen","Johansen","Pedersen","Andersen","Nilsen","Olsen","Lia," "Moe"] },
  DK: { first: ["Kurt","Pia","Lars","Pernille","Morten","Søren","Jesper","Trine","Lene","Allan","Klaus"], last: ["Jensen","Nielsen","Hansen","Kristensen","Pedersen","Larsen","Svendsen","Andersen","Kramer","Thomsen","Jørgensen","Madsen"] },
  PT: { first: ["João","Manuel","António","Maria","Pedro","Ana","Carlos","Sofia","Miguel","Rita","Rui","Inês"], last: ["Silva","Santos","Ferreira","Pereira","Oliveira","Costa","Rodrigues","Martins","Sousa","Fernandes","Gonçalves","Lopes"] },
  GR: { first: ["Giorgos","Dimitris","Nikos","Kostas","Yannis","Maria","Eleni","Sofia","Andreas","Petros","Katerina","Christos"], last: ["Papadopoulos","Georgiou","Nikolaou","Dimitriou","Vlachos","Oikonomou","Papageorgiou","Karagiannis","Christodoulou","Antonopoulos","Makris","Pappas"] },
  FI: { first: ["Matti","Teppo","Pekka","Jari","Timo","Kimmo","Ari","Olli","Kari"," Timo","Heikki","Satu"], last: ["Nikkola","Korhonen","Järvinen","Mäkinen","Mäkelä","Laine","Heikkinen","Koskinen","Alatossava","Haapasaari","Sirola","Vainionpää"] },
  CZ: { first: ["Petr","Josef","Tomáš","David","Pavel","Jiří","Ladislav","Stanislav","Michal","Ota","Petr","Václav"], last: ["Novák","Novák","Svoboda","Dvořák","Hašek","Kučera","Píša","Procházka","Hradil","Kotas","Netušil","Bílek"] },
  RO: { first: ["Ion","Vasile","Florin","Dorin","Cosmin","Mihai","Răzvan","Emilian","Constantin","Alin","George","Mihai"], last: ["Popescu","Ionescu","Predoiu","Stroe","Vasilescu","Toma","Mihu","Marin","Albeanu","Dobre","Gheorghe"] },
  BG: { first: ["Ivan","Georgi","Dimitar","Nikolay","Petar","Elena","Maria","Stoyan","Vasil","Todor","Radka","Krasimir"], last: ["Ivanov","Georgiev","Dimitrov","Petrov","Nikolov","Stoyanova","Todorov","Marinov","Hristov","Kolev","Angelov","Ilieva"] },
  LU: { first: ["Michel","Jean","Claude","Marc","Anne","Marie","Pierre","Nico","Chantal","Georges","Lynn","Paul"], last: ["Schmit","Muller","Weber","Wagner","Hoffmann","Thill","Kremer","Feller","Majerus","Schroeder","Weyland","Goerens"] },
  HR: { first: ["Ivan","Marko","Ante","Luka","Josip","Ana","Marija","Petra","Ivana","Stjepan","Nikola","Mate"], last: ["Horvat","Kovačević","Babić","Marić","Jurić","Novak","Kovačić","Knežević","Vuković","Perić","Radić","Božić"] },
  SK: { first: ["Ján","Peter","Martin","Milan","Jozef","Mária","Zuzana","Katarína","Lukáš","Tomáš","Ivana","Marek"], last: ["Horváth","Kováč","Varga","Tóth","Nagy","Baláz","Szabó","Molnár","Lukáč","Polák","Hudák","Král"] },
  SI: { first: ["Ljubljana","Metka","Alen","Janja","Sašo","Anja","Damijan","Marina","Tina","Nejc","Žiga","Nejc"], last: ["Kovač","Čančev","Kralj","Mrzljak","Kocjan","Kosir","Gabrijel","Vovk","Krajnc","Horvat","Bregar","Kovačič"] },
  EE: { first: ["Jaan","Peeter","Mart","Toomas","Andres","Kadri","Liis","Mari","Karl","Tõnu","Rein","Kersti"], last: ["Tamm","Saar","Sepp","Mägi","Kask","Kukk","Rebane","Ilves","Pärn","Koppel","Lepik","Oja"] },
  LV: { first: ["Jānis","Andris","Māris","Krišjānis","Edgars","Laima","Zane","Elīna","Raimonds","Aivars","Inga","Kārlis"], last: ["Bērziņš","Kalniņš","Ozols","Jansons","Liepiņš","Krūmiņš","Balodis","Eglītis","Zariņš","Pētersons","Vītols","Kļaviņš"] },
  LT: { first: ["Jonas","Tomas","Andrius","Mantas","Darius","Eglė","Rūta","Agnė","Lukas","Petras","Greta","Mindaugas"], last: ["Kazlauskas","Jankauskas","Petrauskas","Stankevičius","Vasiliauskas","Žukauskas","Butkus","Paulauskas","Urbonas","Kavaliauskas","Šimkus","Adomaitis"] },
  MT: { first: ["Joseph","Maria","Anthony","Rita","David","Carmen","Kevin","Josette","Mark","Claire","Paul","Daniela"], last: ["Borg","Camilleri","Vella","Farrugia","Zammit","Galea","Micallef","Grech","Attard","Cassar","Agius","Sammut"] },
  CY: { first: ["Andreas","Giorgos","Nikos","Maria","Eleni","Christos","Yiannis","Anna","Petros","Sofia","Kostas","Despina"], last: ["Georgiou","Christou","Nicolaou","Kyriakou","Andreou","Michael","Papadopoulos","Constantinou","Ioannou","Savva","Vasiliou","Theodorou"] },
  US: { first: ["James","Michael","John","William","David","Emily","Sarah","Jessica","Robert","Christopher","Ashley","Daniel"], last: ["Smith","Johnson","Williams","Brown","Jones","Miller","Davis","Wilson","Anderson","Taylor","Thomas","Martinez"] },
  CA: { first: ["James","Michael","John","William","David","Emily","Sarah","Jessica","Robert","Christopher","Ashley","Daniel"], last: ["Smith","Johnson","Williams","Brown","Jones","Miller","Davis","Wilson","Anderson","Taylor","Thomas","Martinez"] },
  AU: { first: ["James","Michael","John","William","David","Emily","Sarah","Jessica","Robert","Christopher","Ashley","Daniel"], last: ["Smith","Johnson","Williams","Brown","Jones","Miller","Davis","Wilson","Anderson","Taylor","Thomas","Martinez"] },
  JP: { first: ["Hiroshi","Takashi","Kenji","Takeshi","Masaru","Yoshihiro","Takuya","Ryuji","Sota","Naoki","Kenta","Daisuke"], last: ["Sato","Suzuki","Tanaka","Watanabe","Ito","Yamamoto","Sakai","Takahashi","Nakamura","Kobayashi","Kimura","Kondo"] },
  CN: { first: ["Wei","Jun","Tao","Peng","Li","Hao","Cheng","Bang","Ming","Yu","Jun","Sheng"], last: ["Wang","Li","Zhang","Liu","Chen","Yang","Zhou","Wu","Chen","Hu","Gao","Zhao"] },
  EC: { first: ["Juan","Carlos","José","María","Diego","Andrea","Luis","Ana","Miguel","Gabriela","Jorge","Verónica"], last: ["Rodríguez","Vera","Zambrano","Mendoza","Cedeño","Castro","Guerrero","Espinoza","Paredes","Ortiz","Morales","Andrade"] },
  MX: { first: ["José","Carlos","Mario","Rosa","Ana","Diego","Luis","María","Óscar","Gloria","Roberto","Claudia"], last: ["Hernández","Martínez","López","Ramírez","Cruz","Flores","Menjívar","Pérez","Torres","Sandoval","Vásquez","Rivas"] },
  BR: { first: ["José","Marcos","Luiz","Antonio","Carlos","Roberto","Pedro","Lucas","Rafael","Fernando","Bruno","André"], last: ["Silva","Santos","Ferreira","Pereira","Oliveira","Costa","Rodrigues","Martins","Sousa","Fernandes","Gonçalves","Lopes"] },
  ME: { first: ["Ivan","Nikola","Miloš","Luka","Stefan","Ana","Marija","Jelena","Petar","Danilo","Ivana","Vuk"], last: ["Popović","Jovanović","Nikolić","Petrović","Marković","Vuković","Radović","Božović","Milović","Kovačević","Đukić","Ilić"] }
};

// -----------------------------------------------------------------------------
// DETERMINISTIC CLIENT NAME GENERATION
// Generates unique local client name per (country, trade, listing)
// Hash: (tradeIndex * 1000 + listingIndex) % first.length
// -----------------------------------------------------------------------------

function getClientName(countryCode, tradeIndex, listingIndex) {
  const namePool = FOREIGN_NAME_POOLS[countryCode];
  if (!namePool) return `Client ${listingIndex}`;
  const { first, last } = namePool;
  const hash = (tradeIndex * 1000 + listingIndex) % first.length;
  const f = first[hash];
  const lHash = (hash * 7 + 3) % last.length;
  const l = last[lHash];
  return `${f} ${l}`;
}

// -----------------------------------------------------------------------------
// GEO DATA - Regions/States & Municipalities for all 38 countries
// Cascading: Country -> State/Region -> City/Municipality -> Trade
// -----------------------------------------------------------------------------

const GEO_DATA = {
  DE: { regions: [{ code: "BW", name: "Baden-Württemberg", cities: ["Stuttgart","Karlsruhe","Mannheim","Freiburg","Heidelberg"] }, { code: "BY", name: "Bavaria", cities: ["Munich","Nuremberg","Augsburg","Regensburg","Würzburg"] }, { code: "NW", name: "North Rhine-Westphalia", cities: ["Cologne","Düsseldorf","Dortmund","Essen","Münster","Bonn"] }, { code: "HE", name: "Hesse", cities: ["Frankfurt","Wiesbaden","Kassel","Darmstadt"] }, { code: "BE", name: "Berlin", cities: ["Berlin"] }, { code: "HB", name: "Hamburg", cities: ["Hamburg"] }, { code: "LS", name: "Lower Saxony", cities: ["Hanover","Braunschweig","Oldenburg"] }, { code: "SN", name: "Saxony", cities: ["Dresden","Leipzig","Chemnitz"] }, { code: "RP", name: "Rhineland-Palatinate", cities: ["Mainz","Ludwigshafen"] }, { code: "SH", name: "Schleswig-Holstein", cities: ["Kiel","Lübeck"] }, { code: "BB", name: "Brandenburg", cities: ["Potsdam"] }, { code: "ST", name: "Saxony-Anhalt", cities: ["Magdeburg","Halle"] }, { code: "TH", name: "Thuringia", cities: ["Erfurt","Jena"] }, { code: "MV", name: "Mecklenburg-Vorpommern", cities: ["Rostock","Schwerin"] }, { code: "SL", name: "Saarland", cities: ["Saarbrücken"] }, { code: "HB", name: "Bremen", cities: ["Bremen"] }] },
  GB: { regions: [{ code: "LON", name: "Greater London", cities: ["Westminster","Camden","Croydon","Greenwich","Barnet","Bromley"] }, { code: "SE", name: "South East", cities: ["Brighton","Oxford","Reading","Southampton","Maidstone"] }, { code: "NW", name: "North West", cities: ["Manchester","Liverpool","Preston","Bolton"] }, { code: "WM", name: "West Midlands", cities: ["Birmingham","Coventry","Wolverhampton"] }, { code: "YK", name: "Yorkshire", cities: ["Leeds","Sheffield","York","Bradford"] }, { code: "EE", name: "East of England", cities: ["Cambridge","Norwich","Chelmsford"] }, { code: "SW", name: "South West", cities: ["Bristol","Bath","Exeter","Plymouth"] }, { code: "SCT", name: "Scotland", cities: ["Edinburgh","Glasgow","Aberdeen"] }, { code: "WLS", name: "Wales", cities: ["Cardiff","Swansea","Newport"] }, { code: "NI", name: "Northern Ireland", cities: ["Belfast","Derry"] }] },
  FR: { regions: [{ code: "IDF", name: "Île-de-France", cities: ["Paris","Boulogne-Billancourt","Saint-Denis","Versailles","Nanterre"] }, { code: "ARA", name: "Auvergne-Rhône-Alpes", cities: ["Lyon","Grenoble","Saint-Étienne","Annecy"] }, { code: "PACA", name: "Provence-Alpes-Côte d'Azur", cities: ["Marseille","Nice","Toulon","Aix-en-Provence"] }, { code: "NA", name: "Nouvelle-Aquitaine", cities: ["Bordeaux","Limoges","Poitiers","Bayonne"] }, { code: "OC", name: "Occitanie", cities: ["Toulouse","Montpellier","Nîmes","Perpignan"] }, { code: "HDF", name: "Hauts-de-France", cities: ["Lille","Amiens","Roubaix"] }, { code: "GE", name: "Grand Est", cities: ["Strasbourg","Reims","Metz","Nancy"] }, { code: "PL", name: "Pays de la Loire", cities: ["Nantes","Angers","Le Mans"] }, { code: "BT", name: "Brittany", cities: ["Rennes","Brest"] }, { code: "NM", name: "Normandy", cities: ["Rouen","Le Havre","Caen"] }] },
  NL: { provinces: [{ code: "NH", name: "North Holland", cities: ["Amsterdam","Haarlem","Hilversum","Alkmaar"] }, { code: "SH", name: "South Holland", cities: ["Rotterdam","The Hague","Leiden","Delft","Dordrecht"] }, { code: "UT", name: "Utrecht", cities: ["Utrecht","Amersfoort"] }, { code: "NB", name: "North Brabant", cities: ["Eindhoven","Tilburg","Breda","'s-Hertogenbosch"] }, { code: "GL", name: "Gelderland", cities: ["Arnhem","Nijmegen","Apeldoorn"] }, { code: "OV", name: "Overijssel", cities: ["Zwolle","Enschede"] }, { code: "LI", name: "Limburg", cities: ["Maastricht","Venlo"] }, { code: "GR", name: "Groningen", cities: ["Groningen"] }, { code: "FR", name: "Friesland", cities: ["Leeuwarden"] }, { code: "FL", name: "Flevoland", cities: ["Almere","Lelystad"] }, { code: "DR", name: "Drenthe", cities: ["Assen"] }, { code: "ZE", name: "Zeeland", cities: ["Middelburg"] }] },
  CH: { cantons: [{ code: "ZH", name: "Zurich", municipalities: ["Zürich","Winterthur","Uster"] }, { code: "BE", name: "Bern", municipalities: ["Bern","Biel/Bienne","Thun"] }, { code: "VD", name: "Vaud", municipalities: ["Lausanne","Montreux","Nyon"] }, { code: "GE", name: "Geneva", municipalities: ["Geneva","Carouge"] }, { code: "BS", name: "Basel-Stadt", municipalities: ["Basel","Liestal"] }, { code: "BL", name: "Basel-Landschaft", municipalities: ["Basel","Liestal"] }, { code: "AG", name: "Aargau", municipalities: ["Aarau","Baden"] }, { code: "SG", name: "St. Gallen", municipalities: ["St. Gallen","Rapperswil"] }, { code: "LU", name: "Lucerne", municipalities: ["Luzern"] }, { code: "TI", name: "Ticino", municipalities: ["Lugano","Bellinzona"] }, { code: "VS", name: "Valais", municipalities: ["Sion","Zermatt"] }] },
  AT: { regions: [{ code: "V", name: "Vienna", cities: ["Vienna"] }, { code: "G", name: "Graz", cities: ["Graz"] }, { code: "L", name: "Linz", cities: ["Linz"] }, { code: "S", name: "Salzburg", cities: ["Salzburg"] }, { code: "I", name: "Innsbruck", cities: ["Innsbruck"] }] },
  BE: { cities: ["Brussels","Antwerp","Ghent","Charleroi","Liège","Bruges"] },
  IT: { regions: [{ code: "LM", name: "Lombardy", cities: ["Milan","Bergamo"] }, { code: "LA", name: "Lazio", cities: ["Rome"] }, { code: "CN", name: "Campania", cities: ["Naples"] }, { code: "PI", name: "Piedmont", cities: ["Turin"] }, { code: "VE", name: "Veneto", cities: ["Venice","Verona"] }, { code: "TS", name: "Tuscany", cities: ["Florence"] }] },
  ES: { cities: ["Madrid","Barcelona","Seville","Málaga","Valencia","Bilbao"] },
  SE: { cities: ["Stockholm","Gothenburg","Malmö","Uppsala"] },
  PL: { regions: [{ code: "MZ", name: "Masovia", cities: ["Warsaw"] }, { code: "KK", name: "Lesser Poland", cities: ["Kraków"] }, { code: "SL", name: "Silesia", cities: ["Wrocław","Katowice"] }, { code: "PM", name: "Pomerania", cities: ["Gdańsk"] }] },
  IE: { provinces: [{ code: "L", name: "Leinster", cities: ["Dublin"] }, { code: "M", name: "Munster", cities: ["Cork","Limerick"] }, { code: "C", name: "Connacht", cities: ["Galway"] }, { code: "U", name: "Ulster", cities: [] }] },
  NO: { cities: ["Oslo","Bergen","Trondheim","Stavanger"] },
  DK: { regions: [{ code: "H", name: "Capital Region", cities: ["Copenhagen"] }, { code: "C", name: "Central Denmark", cities: ["Aarhus"] }, { code: "S", name: "Southern Denmark", cities: ["Odense"] }] },
  PT: { cities: ["Lisbon","Porto","Faro","Braga"] },
  GR: { regions: [{ code: "A", name: "Attica", cities: ["Athens","Piraeus"] }, { code: "CM", name: "Central Macedonia", cities: ["Thessaloniki"] }, { code: "CR", name: "Crete", cities: ["Heraklion"] }] },
  FI: { regions: [{ code: "U", name: "Uusimaa", cities: ["Helsinki","Espoo"] }, { code: "P", name: "Pirkanmaa", cities: ["Tampere"] }, { code: "T", name: "Southwest Finland", cities: ["Turku"] }] },
  CZ: { cities: ["Prague","Brno","Ostrava"] },
  RO: { cities: ["Bucharest","Cluj-Napoca","Timișoara","Iași"] },
  BG: { cities: ["Sofia","Plovdiv","Varna","Burgas"] },
  LU: { cities: ["Luxembourg City","Esch-sur-Alzette"] },
  HR: { cities: ["Zagreb","Split","Rijeka"] },
  SK: { cities: ["Bratislava","Košice"] },
  SI: { cities: ["Ljubljana","Maribor"] },
  EE: { cities: ["Tallinn","Tartu"] },
  LV: { cities: ["Riga"] },
  LT: { cities: ["Vilnius","Kaunas"] },
  MT: { cities: ["Valletta","Sliema"] },
  CY: { cities: ["Nicosia","Limassol"] },
  US: { regions: [{ code: "CA", name: "California", cities: ["Los Angeles","San Francisco"] }, { code: "NY", name: "New York", cities: ["New York City","Buffalo"] }, { code: "TX", name: "Texas", cities: ["Houston","Austin"] }, { code: "FL", name: "Florida", cities: ["Miami","Orlando"] }, { code: "IL", name: "Illinois", cities: ["Chicago"] }] },
  CA: { regions: [{ code: "ON", name: "Ontario", cities: ["Toronto","Ottawa"] }, { code: "QC", name: "Quebec", cities: ["Montreal"] }, { code: "BC", name: "British Columbia", cities: ["Vancouver"] }, { code: "AB", name: "Alberta", cities: ["Calgary"] }] },
  AU: { states: [{ code: "NSW", name: "New South Wales", cities: ["Sydney"] }, { code: "VIC", name: "Victoria", cities: ["Melbourne"] }, { code: "QLD", name: "Queensland", cities: ["Brisbane"] }, { code: "WA", name: "Western Australia", cities: ["Perth"] }] },
  JP: { cities: ["Tokyo","Osaka","Yokohama","Nagoya","Kyoto"] },
  CN: { cities: ["Beijing","Shanghai","Shenzhen","Guangzhou","Hangzhou"] },
  EC: { regions: [{ code: "P", name: "Pichincha", cities: ["Quito"] }, { code: "G", name: "Guayas", cities: ["Guayaquil"] }, { code: "A", name: "Azuay", cities: ["Cuenca"] }] },
  MX: { regions: [{ code: "DF", name: "Mexico City", cities: ["Mexico City"] }, { code: "JG", name: "Jalisco", cities: ["Guadalajara"] }, { code: "NL", name: "Nuevo León", cities: ["Monterrey"] }, { code: "QR", name: "Quintana Roo", cities: ["Cancún"] }] },
  BR: { regions: [{ code: "SP", name: "São Paulo", cities: ["São Paulo"] }, { code: "RJ", name: "Rio de Janeiro", cities: ["Rio de Janeiro"] }, { code: "MG", name: "Minas Gerais", cities: ["Belo Horizonte"] }, { code: "PR", name: "Paraná", cities: ["Curitiba"] }] },
  ME: { cities: ["Podgorica","Budva","Kotor","Bar"] }
};

// -----------------------------------------------------------------------------
// UTILITY: Format price in local currency
// -----------------------------------------------------------------------------

function formatPrice(eurAmount, countryCode) {
  const country = EUROPEAN_COUNTRIES.find(c => c.code === countryCode);
  if (!country) return `€${eurAmount.toLocaleString()}`;
  const converted = Math.round(eurAmount * country.rate);
  return `${country.currency}${converted.toLocaleString()}`;
}

// Export for global use
window.EUROPEAN_COUNTRIES = EUROPEAN_COUNTRIES;
window.DEFAULT_PRICING_CONFIG = DEFAULT_PRICING_CONFIG;
window.TRADE_CATEGORIES = TRADE_CATEGORIES;
window.GEO_DATA = GEO_DATA;
window.formatPrice = formatPrice;
window.getClientName = getClientName;

// =========================
// INITIALIZE ON LOAD
// =========================

document.addEventListener("DOMContentLoaded", () => {
  // Attach globally for easy access in HTML/App.js
  window.initGeoData = () => ({ countries: EUROPEAN_COUNTRIES, geo: GEO_DATA, trades: TRADE_CATEGORIES });
});