export type Lang = 'en' | 'ro';

export type MenuCourse =
  | 'all'
  | 'plates'
  | 'starters'
  | 'drinks'
  | 'sauces'
  | 'desserts';

export type DietaryCategory =
  | 'all'
  | 'anti-inflammatory'
  | 'high-protein'
  | 'gut-reset'
  | 'plant-based';

export type AllergenKey =
  | 'gluten'
  | 'dairy'
  | 'nuts'
  | 'soy'
  | 'fish'
  | 'eggs'
  | 'sesame';

export type DeliveryZoneId =
  | 'timisoara'
  | 'giroc'
  | 'dumbravita'
  | 'mosnita'
  | 'ghiroda';

export interface BilingualText {
  en: string;
  ro: string;
}

export interface Dish {
  id: string;
  code: string;
  course: Exclude<MenuCourse, 'all'>;
  image: string;
  tightCrop?: boolean;
  featuredInHero?: boolean;
  heroOrder?: number;
  signature?: boolean;
  servingSize: string;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  chefNote: BilingualText;
  tastingNotes: BilingualText;
  priceEur: number;
  priceRon: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  fiberGrams: number;
  calories: number;
  prepMinutes: number;
  glycemicLoad: BilingualText;
  primaryBenefit: BilingualText;
  categories: Exclude<DietaryCategory, 'all'>[];
  ingredients: {
    en: string[];
    ro: string[];
  };
  allergens: BilingualText;
  allergenKeys: AllergenKey[];
  farmOrigin: BilingualText;
  recommendedPairingIds?: string[];
}

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  shortLabel: string;
  etaMinutes: number;
  neighborhoods: BilingualText;
  hubLabel: BilingualText;
  hours: string;
  image: string;
  dailyCapacity: BilingualText;
  localHighlight: BilingualText;
  partnerFarms: BilingualText;
  coordinates: string;
}

export interface RitualStep {
  number: string;
  timeWindow: BilingualText;
  title: BilingualText;
  detail: BilingualText;
  metric: BilingualText;
}

export interface SubscriptionPlan {
  id: 'starter' | 'pro' | 'ritual';
  name: BilingualText;
  tagline: BilingualText;
  mealsPerMonth: number;
  mealsPerWeek: number;
  monthlyEur: number;
  monthlyRon: number;
  weeklyEur: number;
  weeklyRon: number;
  perMealEur: number;
  perMealRon: number;
  highlighted?: boolean;
  features: {
    en: string[];
    ro: string[];
  };
}

export interface DinerNote {
  id: string;
  dishId: string;
  quote: BilingualText;
  author: string;
  zone: string;
  favoriteDish: BilingualText;
}

export type TastingMoodId = 'focus' | 'recovery' | 'restorative' | 'indulgence';
export type TastingDietId = 'omnivore' | 'pescatarian' | 'plant-based';

export interface TastingMood {
  id: TastingMoodId;
  label: BilingualText;
  subtitle: BilingualText;
  sommelierNote: BilingualText;
  pairings: Record<
    TastingDietId,
    {
      plateId: string;
      sauceId: string;
      drinkId: string;
      dessertId?: string;
    }
  >;
}

export const DISHES: Dish[] = [
  // =========================================================================
  // I. SEASONAL PLATES & HARVEST MAINS (10)
  // =========================================================================
  {
    id: 'charred-miso-salmon',
    code: 'FH-01',
    course: 'plates',
    image: './assets/dishes/salmon-dark.jpg',
    tightCrop: true,
    featuredInHero: true,
    heroOrder: 2,
    signature: true,
    servingSize: '410 g',
    name: {
      en: 'Charred Wild Salmon & Broccolini',
      ro: 'Somon Sălbatic cu Miso & Broccolini',
    },
    subtitle: {
      en: 'White-miso glaze, jasmine rice, charred organic broccolini & fresh cilantro',
      ro: 'Glazură de miso alb, orez aromat la abur, broccolini organic tras la foc & coriandru',
    },
    description: {
      en: 'Line-caught wild salmon seared crisp over cast iron with fermented white miso, paired with tender-stem organic broccolini and slow-steamed heirloom rice.',
      ro: 'File de somon sălbatic rumenit pe fontă cu miso alb fermentat natural, alături de broccolini organic fraged și orez gătit lent la abur.',
    },
    chefNote: {
      en: 'Seared to order at 240°C so the skin blisters while the omega-rich center stays silky in thermal stoneware.',
      ro: 'Fript la comandă la 240°C pentru crustă caramelizată și interior suculent, bogat în Omega-3, păstrat impecabil în ambalaj termo-ceramic.',
    },
    tastingNotes: {
      en: 'Caramelized umami · Crisp skin · Bright coriander finish',
      ro: 'Umami caramelizat · Crustă crocantă · Final proaspăt de coriandru',
    },
    priceEur: 14.9,
    priceRon: 74,
    proteinGrams: 42,
    carbsGrams: 44,
    fatGrams: 19,
    fiberGrams: 8,
    calories: 540,
    prepMinutes: 18,
    glycemicLoad: { en: 'Low GL · 9', ro: 'IG Scăzut · 9' },
    primaryBenefit: { en: 'Anti-Inflammatory', ro: 'Antiinflamator' },
    categories: ['anti-inflammatory', 'high-protein'],
    ingredients: {
      en: [
        'Wild-caught Atlantic salmon (190g)',
        'Unpasteurized white miso & ginger glaze',
        'Organic tender-stem broccolini',
        'Steamed heirloom rice',
        'Fresh coriander & cold-pressed sesame',
      ],
      ro: [
        'Somon sălbatic de captură (190g)',
        'Glazură de miso alb nepasteurizat și ghimbir',
        'Broccolini organic fraged',
        'Orez gătit la abur',
        'Coriandru proaspăt și susan presat la rece',
      ],
    },
    allergens: { en: 'Fish, Soy, Sesame', ro: 'Pește, Soia, Susan' },
    allergenKeys: ['fish', 'soy', 'sesame'],
    farmOrigin: {
      en: 'Greens harvested dawn daily in Banat · Wild marine sourcing',
      ro: 'Verdețuri culese dimineața din Banat · Pescuit sălbatic responsabil',
    },
    recommendedPairingIds: ['miso-sesame-emulsion', 'ginger-turmeric-elixir'],
  },
  {
    id: 'crispy-sea-bass',
    code: 'FH-02',
    course: 'plates',
    image: './assets/dishes/fine-fish.jpg',
    featuredInHero: true,
    heroOrder: 1,
    signature: true,
    servingSize: '390 g',
    name: {
      en: 'Crispy Sea Bass & Parsnip Velouté',
      ro: 'Biban de Mare Crocant & Velouté de Păstârnac',
    },
    subtitle: {
      en: 'Pan-roasted sea bass, heirloom carrot, parsnip silk & herb oil jus',
      ro: 'File de biban cu piele crocantă, morcov copt, cremă de păstârnac & ulei de ierburi',
    },
    description: {
      en: 'Crisp-skinned wild sea bass resting over whipped organic parsnip purée, caramelized Banat heirloom carrot, pumpkin emulsion, and roasted vegetable jus infused with cold-pressed chive oil.',
      ro: 'File de biban de mare cu piele crocantă așezat pe piure catifelat de păstârnac organic, morcov copt de Banat, emulsie de dovleac și jus vegetal cu ulei de arpagic.',
    },
    chefNote: {
      en: 'Zero heavy butter or cream — velvet texture comes purely from slow-roasted root aromatics and cold-pressed olive oil.',
      ro: 'Zero unt greu sau smântână procesată — textura catifelată vine exclusiv din rădăcinoase coapte lent și ulei de măsline extravirgin.',
    },
    tastingNotes: {
      en: 'Delicate sea brine · Silky sweet root · Fresh chive oil',
      ro: 'Note fine marine · Rădăcinoase catifelate · Ulei proaspăt de arpagic',
    },
    priceEur: 15.9,
    priceRon: 79,
    proteinGrams: 38,
    carbsGrams: 34,
    fatGrams: 16,
    fiberGrams: 7,
    calories: 480,
    prepMinutes: 18,
    glycemicLoad: { en: 'Low GL · 8', ro: 'IG Scăzut · 8' },
    primaryBenefit: { en: 'Cognitive Focus', ro: 'Claritate Mentală' },
    categories: ['anti-inflammatory', 'high-protein'],
    ingredients: {
      en: [
        'Line-caught sea bass fillet (185g)',
        'Organic Banat parsnip & thyme velouté',
        'Honey-roasted heirloom carrot',
        'Cold-pressed chive & parsley oil',
        'Fresh pea shoots & mineral sea salt',
      ],
      ro: [
        'File de biban de mare sălbatic (185g)',
        'Velouté de păstârnac organic din Banat cu cimbru',
        'Morcov copt cu note ușoare de ierburi',
        'Ulei presat la rece de arpagic și pătrunjel',
        'Lăstari de mazăre și sare marină minerală',
      ],
    },
    allergens: { en: 'Fish', ro: 'Pește' },
    allergenKeys: ['fish'],
    farmOrigin: {
      en: 'Root vegetables from Ghiroda & Recaș organic growers',
      ro: 'Rădăcinoase de la ferme organice din Ghiroda & Recaș',
    },
    recommendedPairingIds: ['wild-garlic-herb-oil', 'elderflower-verbena-tonic'],
  },
  {
    id: 'hokkaido-pumpkin-veloute',
    code: 'FH-03',
    course: 'starters',
    image: './assets/dishes/pumpkin-seeds.jpg',
    featuredInHero: true,
    heroOrder: 3,
    signature: true,
    servingSize: '380 ml',
    name: {
      en: 'Hokkaido Pumpkin Velouté & Pepitas',
      ro: 'Velouté de Dovleac Hokkaido & Semințe Coapte',
    },
    subtitle: {
      en: 'Fire-roasted organic squash, toasted Banat pepitas, ginger & cultured cream',
      ro: 'Dovleac organic copt la cuptor, semințe prăjite de Banat, ghimbir & cremă fermentată',
    },
    description: {
      en: 'Whole-roasted Hokkaido pumpkin blended velvety with fresh ginger root, turmeric, roasted garlic, finished with crunchy Banat pumpkin seeds and a swirl of organic cultured cashew-coconut cream.',
      ro: 'Dovleac Hokkaido copt întreg și pasat fin cu ghimbir proaspăt, turmeric și usturoi copt, desăvârșit cu semințe crocante de dovleac din Banat și cremă vegetală fermentată.',
    },
    chefNote: {
      en: 'High bioavailable beta-carotene and warm ginger aromatics built for calm digestion and sustained afternoon warmth.',
      ro: 'Bogat în beta-caroten biodisponibil și ghimbir proaspăt, conceput pentru digestie ușoară și energie constantă toată după-amiaza.',
    },
    tastingNotes: {
      en: 'Velvety roasted squash · Warm ginger · Toasted nutty crunch',
      ro: 'Dovleac copt catifelat · Ghimbir cald · Crocant de semințe prăjite',
    },
    priceEur: 11.5,
    priceRon: 57,
    proteinGrams: 16,
    carbsGrams: 38,
    fatGrams: 15,
    fiberGrams: 11,
    calories: 360,
    prepMinutes: 14,
    glycemicLoad: { en: 'Low GL · 7', ro: 'IG Scăzut · 7' },
    primaryBenefit: { en: 'Gut Restoration', ro: 'Refacere Digestivă' },
    categories: ['plant-based', 'gut-reset', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Organic Hokkaido & muscat pumpkin',
        'Fresh turmeric & pressed ginger root',
        'Toasted raw Banat pepitas',
        'Cultured organic cashew cream',
        'Micro-marjoram & Aleppo chili',
      ],
      ro: [
        'Dovleac organic Hokkaido și plăcintar',
        'Turmeric proaspăt și rădăcină de ghimbir',
        'Semințe crude de dovleac prăjite ușor din Banat',
        'Cremă fermentată din caju organic',
        'Micro-măghiran și fulgi blânzi de ardei Aleppo',
      ],
    },
    allergens: { en: 'Tree Nuts (Cashew)', ro: 'Fructe cu coajă (Caju)' },
    allergenKeys: ['nuts'],
    farmOrigin: {
      en: 'Pumpkins & pepitas from Timiș organic cooperative',
      ro: 'Dovleci și semințe din cooperativa organică Timiș',
    },
    recommendedPairingIds: ['fermented-chili-honey', 'seabuckthorn-honey-kombucha'],
  },
  {
    id: 'duck-sour-cherry',
    code: 'FH-09',
    course: 'plates',
    image: './assets/dishes/duck-sour-cherry.jpg',
    signature: true,
    servingSize: '395 g',
    name: {
      en: 'Seared Duck Breast, Black Garlic & Sour Cherry',
      ro: 'Piept de Rață, Usturoi Negru & Jus de Vișine',
    },
    subtitle: {
      en: 'Rosy pasture duck, roasted figs, fermented black garlic & wild thyme jus',
      ro: 'Rață rumenită roz, smochine coapte, usturoi negru fermentat & jus de vișine',
    },
    description: {
      en: 'Slow-rendered pasture duck breast seared to a crisp amber skin and sliced rosy over roasted celeriac silk, glossy Banat sour-cherry reduction, charred figs, and aged black garlic.',
      ro: 'Piept de rață de pășune cu piele crocantă, servit roz pe piure fin de țelină coaptă, reducție lucioasă de vișine din Banat, smochine coapte și usturoi negru maturat.',
    },
    chefNote: {
      en: 'Sour cherries bring bright natural anthocyanins that slice cleanly through rich duck fat without any added sugar.',
      ro: 'Vișinele aduc antociani naturali și aciditate vie care echilibrează perfect rața, fără niciun gram de zahăr adăugat.',
    },
    tastingNotes: {
      en: 'Crisp rendered skin · Tart sour cherry · Deep balsamic black garlic',
      ro: 'Piele crocantă · Vișine ușor acrișoare · Usturoi negru profund',
    },
    priceEur: 17.5,
    priceRon: 87,
    proteinGrams: 44,
    carbsGrams: 28,
    fatGrams: 24,
    fiberGrams: 6,
    calories: 520,
    prepMinutes: 20,
    glycemicLoad: { en: 'Low GL · 8', ro: 'IG Scăzut · 8' },
    primaryBenefit: { en: 'Evening Indulgence', ro: 'Cină de Colecție' },
    categories: ['high-protein', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Free-range Banat duck breast (200g)',
        'Tart sour cherry & wild thyme reduction',
        '90-day fermented black garlic',
        'Roasted celeriac silk & charred orchard figs',
        'Flaky mineral salt & cracked tellicherry pepper',
      ],
      ro: [
        'Piept de rață de pășune din Banat (200g)',
        'Reducție de vișine și cimbru sălbatic',
        'Usturoi negru fermentat 90 de zile',
        'Piure de țelină coaptă și smochine rumenite',
        'Sare minerală și piper negru proaspăt măcinat',
      ],
    },
    allergens: { en: 'Celery', ro: 'Țelină' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Pasture waterfowl from Arad border farms · Orchard cherries from Recaș',
      ro: 'Rață de pășune din vestul Banatului · Vișine din livezile Recaș',
    },
    recommendedPairingIds: ['fermented-chili-honey', 'hibiscus-pomegranate-infusion'],
  },
  {
    id: 'truffle-buckwheat-risotto',
    code: 'FH-10',
    course: 'plates',
    image: './assets/dishes/truffle-buckwheat-risotto.jpg',
    signature: true,
    servingSize: '390 g',
    name: {
      en: 'Wild Porcini & Black Truffle Buckwheat Risotto',
      ro: 'Risotto de Hrișcă cu Hribi & Trufe Negre',
    },
    subtitle: {
      en: 'Toasted organic buckwheat, forest porcini, shaved Banat truffle & crispy sage',
      ro: 'Hrișcă organică prăjită, hribi de pădure, trufe negre de Banat & salvie crocantă',
    },
    description: {
      en: 'Nutty sprouted organic buckwheat slowly mantecato in roasted mushroom stock with golden-seared Carpathian porcini, freshly shaved black truffle, crisp garden sage, and emerald herb oil.',
      ro: 'Hrișcă organică germinată gătită lent în supă de ciuperci coapte cu hribi de pădure, trufe negre proaspăt rase din Banat, salvie crocantă și ulei verde de ierburi.',
    },
    chefNote: {
      en: 'Naturally gluten-free buckwheat delivers complete rutin polyphenols and a deeply comforting forest aroma.',
      ro: 'Hrișca natural fără gluten oferă polifenoli valoroși și o aromă profundă de pădure, fără greutatea orezului alb.',
    },
    tastingNotes: {
      en: 'Earthy forest porcini · Aromatic black truffle · Crispy sage',
      ro: 'Hribi de pădure · Aromă fină de trufe negre · Salvie crocantă',
    },
    priceEur: 14.5,
    priceRon: 72,
    proteinGrams: 19,
    carbsGrams: 46,
    fatGrams: 17,
    fiberGrams: 11,
    calories: 430,
    prepMinutes: 17,
    glycemicLoad: { en: 'Low GL · 8', ro: 'IG Scăzut · 8' },
    primaryBenefit: { en: 'Forest Longevity', ro: 'Longevitate & Fibre' },
    categories: ['plant-based', 'anti-inflammatory', 'gut-reset'],
    ingredients: {
      en: [
        'Organic toasted whole-groat buckwheat',
        'Foraged Carpathian porcini & shiitake mushrooms',
        'Freshly shaved Banat black truffle',
        'Crisp garden sage leaves & thyme',
        'Cold-pressed extra-virgin olive oil & nutritional yeast',
      ],
      ro: [
        'Hrișcă organică integrală ușor prăjită',
        'Hribi de pădure și ciuperci shiitake',
        'Trufe negre proaspăt rase din Banat',
        'Frunze crocante de salvie și cimbru',
        'Ulei de măsline extravirgin și fulgi de drojdie inactivă',
      ],
    },
    allergens: { en: 'None (Naturally Gluten-Free & Plant-Based)', ro: 'Fără alergeni majori (Fără gluten & 100% vegetal)' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Wild porcini & black truffles foraged in Caraș-Severin woodlands',
      ro: 'Hribi și trufe negre culese din pădurile Caraș-Severin',
    },
    recommendedPairingIds: ['wild-garlic-herb-oil', 'ceremonial-matcha-oat'],
  },
  {
    id: 'fire-roasted-pasture-chicken',
    code: 'FH-04',
    course: 'plates',
    image: './assets/dishes/herb-poultry.jpg',
    servingSize: '430 g',
    name: {
      en: 'Fire-Roasted Pasture Chicken & Charred Tomato',
      ro: 'Pui de Pășune la Jar & Roșii Coapte',
    },
    subtitle: {
      en: 'Sumac & wild-thyme pasture poultry, blistered heirloom tomato & warm spelt flatbread',
      ro: 'Pui de pășune cu sumac și cimbru sălbatic, roșii coapte la flacără & lipie caldă de spelta',
    },
    description: {
      en: 'Slow-raised antibiotic-free pasture chicken marinated 18 hours in wild thyme, crushed sumac, and olive oil, flame-roasted beside blistered orchard tomatoes, charred sweet onion, and ancient spelt flatbread.',
      ro: 'Pui de pășune crescut lent fără antibiotice, marinat 18 ore cu cimbru sălbatic, sumac și ulei extravirgin, fript pe jar alături de roșii coapte, ceapă dulce caramelizată și lipie integrală de spelta.',
    },
    chefNote: {
      en: '46 grams of clean complete protein with zero seed oils, paired with polyphenol-rich charred lycopene tomatoes.',
      ro: '46 grame de proteină completă fără uleiuri rafinate de semințe, completată de roșii coapte bogate în licopen.',
    },
    tastingNotes: {
      en: 'Live-fire char · Tangy crimson sumac · Sweet blistered tomato',
      ro: 'Note de jar viu · Sumac aromat · Roșii dulci coapte',
    },
    priceEur: 13.9,
    priceRon: 69,
    proteinGrams: 46,
    carbsGrams: 36,
    fatGrams: 22,
    fiberGrams: 6,
    calories: 560,
    prepMinutes: 20,
    glycemicLoad: { en: 'Low GL · 10', ro: 'IG Scăzut · 10' },
    primaryBenefit: { en: 'Muscle Recovery', ro: 'Refacere Musculară' },
    categories: ['high-protein'],
    ingredients: {
      en: [
        'Free-range pasture chicken (220g)',
        'Sumac, wild thyme & garlic marinade',
        'Blistered heirloom tomato & charred onion',
        'Stone-ground ancient spelt flatbread',
        'Whipped garlic-yogurt tahini dip',
      ],
      ro: [
        'Pui de pășune crescut liber (220g)',
        'Marinadă de sumac, cimbru sălbatic și usturoi',
        'Roșii heirloom și ceapă coaptă pe jar',
        'Lipie din făină integrală de grâu spelta',
        'Sos cremos de iaurt grecesc cu tahini',
      ],
    },
    allergens: { en: 'Gluten (Spelt), Dairy, Sesame', ro: 'Gluten (Spelta), Lactate, Susan' },
    allergenKeys: ['gluten', 'dairy', 'sesame'],
    farmOrigin: {
      en: 'Pasture poultry from Lugoj hills · Tomatoes from Dumbrăvița',
      ro: 'Pui de pășune din dealurile Lugojului · Roșii din Dumbrăvița',
    },
    recommendedPairingIds: ['lemon-tahini-sumac', 'ginger-turmeric-elixir'],
  },
  {
    id: 'avocado-sweet-potato-bowl',
    code: 'FH-05',
    course: 'plates',
    image: './assets/dishes/rainbow-quinoa.jpg',
    servingSize: '420 g',
    name: {
      en: 'Avocado, Sweet Potato & Tahini Bowl',
      ro: 'Bol cu Avocado, Cartof Dulce & Tahini',
    },
    subtitle: {
      en: 'Roasted sweet potato, sprouted chickpeas, watermelon radish, vine tomatoes & lemon tahini',
      ro: 'Cartof dulce copt, năut germinat, ridiche pepene, roșii pe ciorchine & tahini cu lămâie',
    },
    description: {
      en: 'A vibrant living-color harvest bowl uniting caramelized organic sweet potato cubes, creamy Hass avocado, sprouted chickpeas, crisp watermelon radish, micro-broccoli sprouts, and bright lemon-tahini dressing.',
      ro: 'Un bol viu de sezon care reunește cartof dulce organic caramelizat, avocado Hass cremos, năut germinat, ridiche crocantă, micro-lăstari de broccoli și dressing de tahini cu lămâie.',
    },
    chefNote: {
      en: '14 grams of prebiotic plant fiber and live sulforaphane-rich broccoli microgreens harvested the same morning.',
      ro: '14 grame de fibre prebiotice vegetale și micro-lăstari proaspeți bogați în sulforafan, culeși în aceeași dimineață.',
    },
    tastingNotes: {
      en: 'Caramelized sweetness · Crisp peppery radish · Bright lemon tahini',
      ro: 'Dulceață caramelizată · Ridiche crocantă · Tahini vibrant de lămâie',
    },
    priceEur: 12.5,
    priceRon: 62,
    proteinGrams: 22,
    carbsGrams: 52,
    fatGrams: 18,
    fiberGrams: 14,
    calories: 450,
    prepMinutes: 15,
    glycemicLoad: { en: 'Low GL · 9', ro: 'IG Scăzut · 9' },
    primaryBenefit: { en: 'Microbiome Diversity', ro: 'Diversitate Microbiom' },
    categories: ['plant-based', 'gut-reset', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Caramelized organic sweet potato',
        'Ripe Hass avocado & cracked pepper',
        'Sprouted organic chickpeas',
        'Watermelon radish, vine cherry tomatoes & red cabbage',
        'Fresh broccoli microgreens & raw lemon tahini',
      ],
      ro: [
        'Cartof dulce organic copt lent',
        'Avocado Hass copt și piper proaspăt măcinat',
        'Năut organic germinat',
        'Ridiche pepene, roșii cherry pe ciorchine și varză roșie',
        'Micro-lăstari de broccoli și sos crud de tahini cu lămâie',
      ],
    },
    allergens: { en: 'Sesame', ro: 'Susan' },
    allergenKeys: ['sesame'],
    farmOrigin: {
      en: 'Microgreens grown in Giroc urban greenhouse',
      ro: 'Micro-lăstari cultivați în sera urbană din Giroc',
    },
    recommendedPairingIds: ['lemon-tahini-sumac', 'ginger-turmeric-elixir'],
  },
  {
    id: 'beet-hummus-trout-bowl',
    code: 'FH-06',
    course: 'plates',
    image: './assets/dishes/nourish-lentil.jpg',
    servingSize: '410 g',
    name: {
      en: 'Ruby Beet Hummus, Chickpea & Smoked Trout',
      ro: 'Humus de Sfeclă Roșie, Năut & Păstrăv Afumat',
    },
    subtitle: {
      en: 'Roasted spiced chickpeas, sheep feta, smoked mountain trout, edamame & ruby beetroot dip',
      ro: 'Năut copt condimentat, brânză de oaie, păstrăv afumat de munte, edamame & humus de sfeclă',
    },
    description: {
      en: 'Beechwood-smoked Carpathian trout paired with crispy spiced chickpeas, artisan Banat sheep cheese, roasted turmeric cauliflower, green edamame, avocado, and vibrant ruby roasted-beetroot hummus.',
      ro: 'Păstrăv carpatic afumat la lemn de fag alături de năut crocant, brânză artizanală de oaie din Banat, conopidă coaptă cu turmeric, edamame, avocado și humus rubiniu de sfeclă coaptă.',
    },
    chefNote: {
      en: 'Natural dietary nitrates from roasted red beet support clean blood flow and sustained endurance without heavy starches.',
      ro: 'Nitrații naturali din sfecla roșie coaptă susțin oxigenarea și energia susținută, fără carbohidrați grei.',
    },
    tastingNotes: {
      en: 'Gentle beechwood smoke · Earthy sweet beet · Creamy sheep feta',
      ro: 'Fum fin de fag · Sfeclă coaptă dulceagă · Brânză fină de oaie',
    },
    priceEur: 13.9,
    priceRon: 69,
    proteinGrams: 34,
    carbsGrams: 39,
    fatGrams: 21,
    fiberGrams: 12,
    calories: 510,
    prepMinutes: 16,
    glycemicLoad: { en: 'Low GL · 8', ro: 'IG Scăzut · 8' },
    primaryBenefit: { en: 'Cardio & Circulation', ro: 'Energie & Circulație' },
    categories: ['anti-inflammatory', 'gut-reset', 'high-protein'],
    ingredients: {
      en: [
        'Beechwood-smoked mountain trout',
        'Roasted ruby beetroot & tahini hummus',
        'Crisp turmeric cauliflower & spiced chickpeas',
        'Artisan Banat sheep feta & baby spinach',
        'Organic edamame, cherry tomatoes & avocado',
      ],
      ro: [
        'Păstrăv de munte afumat la lemn de fag',
        'Humus rubiniu de sfeclă coaptă și tahini',
        'Conopidă coaptă cu turmeric și năut condimentat',
        'Brânză artizanală de oaie din Banat și spanac tânăr',
        'Edamame organic, roșii cherry și avocado',
      ],
    },
    allergens: { en: 'Fish, Dairy, Soy, Sesame', ro: 'Pește, Lactate, Soia, Susan' },
    allergenKeys: ['fish', 'dairy', 'soy', 'sesame'],
    farmOrigin: {
      en: 'Mountain trout from Caraș-Severin · Organic beets from Moșnița',
      ro: 'Păstrăv din Caraș-Severin · Sfeclă organică din Moșnița',
    },
    recommendedPairingIds: ['wild-garlic-herb-oil', 'hibiscus-pomegranate-infusion'],
  },
  {
    id: 'ginger-tofu-edamame-bowl',
    code: 'FH-07',
    course: 'plates',
    image: './assets/dishes/harvest-greens.jpg',
    servingSize: '400 g',
    name: {
      en: 'Ginger-Seared Tofu, Edamame & Quail Egg',
      ro: 'Tofu cu Ghimbir, Edamame & Ouă de Prepeliță',
    },
    subtitle: {
      en: 'Crisp organic tofu, soft-boiled quail eggs, fermented purple cabbage & crisp greens',
      ro: 'Tofu organic rumenit, ouă fierte moi de prepeliță, varză roșie fermentată & verdețuri',
    },
    description: {
      en: 'Golden-seared organic tofu glazed in toasted sesame and fresh ginger, layered with shelled edamame, pasture quail eggs, probiotic pickled purple cabbage, sweet corn, and crisp garden cucumber.',
      ro: 'Tofu organic rumenit auriu în susan și ghimbir proaspăt, așezat alături de edamame, ouă de prepeliță, varză roșie fermentată probiotic, porumb dulce și castraveți crocanți de grădină.',
    },
    chefNote: {
      en: 'Combines complete plant-and-egg amino acids with naturally fermented red cabbage for calm midday mental stamina.',
      ro: 'Îmbină aminoacizi compleți din plante și ou de prepeliță cu varză roșie fermentată natural pentru focus susținut.',
    },
    tastingNotes: {
      en: 'Crisp ginger glaze · Tangy kraut · Creamy yolk finish',
      ro: 'Glazură crocantă de ghimbir · Varză fermentată · Gălbenuș fin',
    },
    priceEur: 12.9,
    priceRon: 64,
    proteinGrams: 31,
    carbsGrams: 37,
    fatGrams: 17,
    fiberGrams: 10,
    calories: 440,
    prepMinutes: 15,
    glycemicLoad: { en: 'Low GL · 8', ro: 'IG Scăzut · 8' },
    primaryBenefit: { en: 'Probiotic Balance', ro: 'Echilibru Probiotic' },
    categories: ['high-protein', 'gut-reset'],
    ingredients: {
      en: [
        'Organic non-GMO sprouted tofu glazed with ginger',
        'Free-range Banat quail eggs',
        'House-fermented purple cabbage',
        'Organic edamame, cucumber & cherry tomatoes',
        'Crisp butterhead lettuce & scallions',
      ],
      ro: [
        'Tofu organic nemodificat genetic, rumenit cu ghimbir',
        'Ouă de prepeliță de la fermă din Banat',
        'Varză roșie fermentată în bucătăria noastră',
        'Edamame organic, castraveți și roșii cherry',
        'Salată fragedă și ceapă verde proaspătă',
      ],
    },
    allergens: { en: 'Soy, Eggs, Sesame', ro: 'Soia, Ouă, Susan' },
    allergenKeys: ['soy', 'eggs', 'sesame'],
    farmOrigin: {
      en: 'Quail eggs & garden greens from Ghiroda family farm',
      ro: 'Ouă de prepeliță și salate din ferma de familie Ghiroda',
    },
    recommendedPairingIds: ['miso-sesame-emulsion', 'ceremonial-matcha-oat'],
  },
  {
    id: 'sourdough-avocado-tartine',
    code: 'FH-08',
    course: 'starters',
    image: './assets/dishes/avocado-sourdough.jpg',
    servingSize: '310 g',
    name: {
      en: 'Artisan Sourdough, Avocado & Pasture Egg',
      ro: 'Tartină cu Maia, Avocado & Ou de Țară',
    },
    subtitle: {
      en: '36-hour stone-milled sourdough, smashed lime avocado, runny pasture egg & chili flakes',
      ro: 'Pâine cu maia fermentată 36h, avocado zdrobit cu lime, ou moale de țară & fulgi chili',
    },
    description: {
      en: 'Thick-cut 36-hour naturally fermented whole-grain sourdough toasted to a crackle, layered with lime-pressed Hass avocado, a golden-yolk pasture egg, flaky sea salt, and crushed Aleppo pepper.',
      ro: 'Felie groasă de pâine integrală cu maia fermentată natural 36 de ore, prăjită crocant, acoperită cu avocado zdrobit cu lime, ou de țară cu gălbenuș cremos, sare grunjoasă și fulgi de chili.',
    },
    chefNote: {
      en: 'Long-fermented sourdough naturally breaks down phytic acid for effortless morning or late-afternoon digestion.',
      ro: 'Fermentația lungă cu maia face glutenul mult mai ușor de digerat — ideală dimineața sau la o pauză rapidă.',
    },
    tastingNotes: {
      en: 'Crackling sourdough crust · Bright lime · Golden pasture yolk',
      ro: 'Coajă crocantă cu maia · Lime proaspăt · Gălbenuș auriu',
    },
    priceEur: 10.9,
    priceRon: 54,
    proteinGrams: 21,
    carbsGrams: 34,
    fatGrams: 22,
    fiberGrams: 9,
    calories: 420,
    prepMinutes: 12,
    glycemicLoad: { en: 'Low GL · 9', ro: 'IG Scăzut · 9' },
    primaryBenefit: { en: 'Steady Morning Fuel', ro: 'Energie Stabilă' },
    categories: ['plant-based', 'gut-reset'],
    ingredients: {
      en: [
        '36-hour fermented organic whole-grain sourdough',
        'Smashed Hass avocado with fresh lime zest',
        'Pasture-raised golden-yolk egg',
        'Crushed red chili flakes & cracked black pepper',
        'Cold-pressed extra-virgin olive oil & flaky salt',
      ],
      ro: [
        'Pâine integrală organică cu maia (36h fermentare)',
        'Avocado Hass zdrobit cu coajă și suc de lime',
        'Ou proaspăt de țară cu gălbenuș intens',
        'Fulgi de chili și piper negru proaspăt râșnit',
        'Ulei extravirgin presat la rece și fulgi de sare marină',
      ],
    },
    allergens: { en: 'Gluten, Eggs', ro: 'Gluten, Ouă' },
    allergenKeys: ['gluten', 'eggs'],
    farmOrigin: {
      en: 'Artisan bakery in Iosefin, Timișoara · Eggs from Moșnița',
      ro: 'Brutărie cu maia din Iosefin, Timișoara · Ouă din Moșnița',
    },
    recommendedPairingIds: ['fermented-chili-honey', 'ceremonial-matcha-oat'],
  },

  // =========================================================================
  // II. STARTERS & SMALL PLATES (4)
  // =========================================================================
  {
    id: 'burrata-charred-figs',
    code: 'ST-01',
    course: 'starters',
    image: './assets/dishes/burrata-charred-figs.jpg',
    signature: true,
    servingSize: '210 g',
    name: {
      en: 'Artisan Burrata, Charred Figs & Pistachio Dukkah',
      ro: 'Burrata Artizanală, Smochine Coapte & Dukkah de Fistic',
    },
    subtitle: {
      en: 'Creamy Puglia-style burrata, flame-kissed purple figs, toasted pistachio spice & basil oil',
      ro: 'Burrata cremoasă, smochine rumenite la flacără, dukkah de fistic prăjit & ulei de busuioc',
    },
    description: {
      en: 'Hand-pulled creamy burrata paired with honeyed charred orchard figs, house-roasted green pistachio and coriander seed dukkah, micro basil, and cold-pressed olive oil.',
      ro: 'Burrata cremoasă alături de smochine proaspete coapte la flacără, dukkah artizanal de fistic și coriandru, micro-busuioc și ulei de măsline extravirgin.',
    },
    chefNote: {
      en: 'Toasted fennel and coriander seeds in our pistachio dukkah awaken digestion right before a main course.',
      ro: 'Semințele prăjite de fenicul și coriandru din dukkah pregătesc perfect digestia înaintea felului principal.',
    },
    tastingNotes: {
      en: 'Silky milk cream · Jammy warm fig · Aromatic pistachio crunch',
      ro: 'Cremă fină de lapte · Smochine caramelizate · Crocant de fistic',
    },
    priceEur: 9.5,
    priceRon: 47,
    proteinGrams: 15,
    carbsGrams: 18,
    fatGrams: 21,
    fiberGrams: 4,
    calories: 320,
    prepMinutes: 8,
    glycemicLoad: { en: 'Low GL · 6', ro: 'IG Scăzut · 6' },
    primaryBenefit: { en: 'Digestive Prelude', ro: 'Aperitiv Digestiv' },
    categories: ['anti-inflammatory'],
    ingredients: {
      en: [
        'Artisan fresh cow-milk burrata (125g)',
        'Flame-charred ripe purple figs',
        'House pistachio, fennel & coriander dukkah',
        'Cold-pressed extra-virgin olive oil & micro basil',
        'Flaky sea salt & aged grape must drops',
      ],
      ro: [
        'Burrata proaspătă artizanală (125g)',
        'Smochine coapte rumenite ușor la flacără',
        'Dukkah din fistic, semințe de fenicul și coriandru',
        'Ulei extravirgin presat la rece și micro-busuioc',
        'Sare grunjoasă și picături de must maturat',
      ],
    },
    allergens: { en: 'Dairy, Tree Nuts (Pistachio)', ro: 'Lactate, Fructe cu coajă (Fistic)' },
    allergenKeys: ['dairy', 'nuts'],
    farmOrigin: {
      en: 'Small-batch dairy partner · Micro herbs from Giroc greenhouse',
      ro: 'Brânzeturi artizanale · Micro-ierburi din sera Giroc',
    },
    recommendedPairingIds: ['fermented-chili-honey', 'elderflower-verbena-tonic'],
  },
  {
    id: 'smoked-eggplant-flatbread',
    code: 'ST-03',
    course: 'starters',
    image: './assets/dishes/smoked-eggplant-flatbread.jpg',
    servingSize: '230 g',
    name: {
      en: 'Fire-Smoked Eggplant Caviar & Spelt Flatbread',
      ro: 'Salată Fină de Vinete Afumate & Lipie de Spelta',
    },
    subtitle: {
      en: 'Charcoal-roasted Banat eggplant, ruby pomegranate, herb oil & warm blistered flatbread',
      ro: 'Vinete de Banat coapte pe jar, rodie rubinie, ulei de ierburi & lipie caldă de spelta',
    },
    description: {
      en: 'Banat garden eggplants charred whole over live hardwood embers until smoky and silky, hand-chopped with cold-pressed olive oil, lemon zest, pomegranate arils, and served with warm spelt flatbread.',
      ro: 'Vinete de grădină din Banat coapte întregi pe jar de lemn, tocate manual cu ulei extravirgin, coajă de lămâie și boabe de rodie, alături de lipie caldă de spelta.',
    },
    chefNote: {
      en: 'Our elevated love letter to the classic Banat summer appetizer — zero mayonnaise, pure fire smoke and cold-pressed oil.',
      ro: 'Omagiul nostru rafinat pentru gustul autentic din Banat — zero maioneză, doar fum de jar și ulei presat la rece.',
    },
    tastingNotes: {
      en: 'Deep woodfire smoke · Bright pomegranate pop · Warm spelt char',
      ro: 'Fum autentic de lemn · Rodie proaspătă · Lipie caldă aromată',
    },
    priceEur: 7.9,
    priceRon: 39,
    proteinGrams: 9,
    carbsGrams: 31,
    fatGrams: 12,
    fiberGrams: 8,
    calories: 270,
    prepMinutes: 10,
    glycemicLoad: { en: 'Low GL · 7', ro: 'IG Scăzut · 7' },
    primaryBenefit: { en: 'Prebiotic Heritage', ro: 'Fibre Prebiotice' },
    categories: ['plant-based', 'gut-reset', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Hardwood-charred organic Banat eggplants',
        'Fresh pomegranate arils & toasted sesame',
        'Cold-pressed extra-virgin olive & parsley oil',
        'Warm stone-ground ancient spelt flatbread',
        'Lemon zest & mineral sea salt',
      ],
      ro: [
        'Vinete organice din Banat coapte pe jar de lemn',
        'Boabe proaspete de rodie și susan prăjit',
        'Ulei extravirgin de măsline și ulei de pătrunjel',
        'Lipie caldă din făină integrală de spelta',
        'Coajă de lămâie și sare marină minerală',
      ],
    },
    allergens: { en: 'Gluten (Spelt), Sesame', ro: 'Gluten (Spelta), Susan' },
    allergenKeys: ['gluten', 'sesame'],
    farmOrigin: {
      en: 'Garden eggplants from Moșnița & Dumbrăvița smallholders',
      ro: 'Vinete de grădină din Moșnița & Dumbrăvița',
    },
    recommendedPairingIds: ['lemon-tahini-sumac', 'seabuckthorn-honey-kombucha'],
  },

  // =========================================================================
  // III. BOTANICAL DRINKS, ELIXIRS & COLD-PRESSED (6)
  // =========================================================================
  {
    id: 'ginger-turmeric-elixir',
    code: 'DR-01',
    course: 'drinks',
    image: './assets/drinks/ginger-turmeric-elixir.jpg',
    signature: true,
    servingSize: '250 ml',
    name: {
      en: 'Golden Ginger & Turmeric Fire Elixir',
      ro: 'Elixir Auriu de Ghimbir & Turmeric',
    },
    subtitle: {
      en: 'Cold-pressed Peruvian ginger, raw turmeric root, Sicilian lemon, black pepper & Banat honey',
      ro: 'Ghimbir presat la rece, rădăcină de turmeric, lămâie, piper negru & miere crudă de Banat',
    },
    description: {
      en: 'Pressed fresh every morning on a slow hydraulic juicer — fiery ginger and luminous fresh turmeric root balanced with Sicilian lemon, a whisper of raw Banat acacia honey, and cracked black pepper for curcumin absorption.',
      ro: 'Presat la rece în fiecare dimineață — ghimbir intens și rădăcină proaspătă de turmeric echilibrate cu lămâie, un strop de miere crudă de salcâm din Banat și piper negru pentru absorbția curcuminei.',
    },
    chefNote: {
      en: 'Our signature morning ignition — crisp citrus brightness followed by a clean, lasting botanical warmth.',
      ro: 'Elixirul semnătură al bucătăriei — prospețime de citrice urmată de o căldură botanică curată și energizantă.',
    },
    tastingNotes: {
      en: 'Bright citrus snap · Peppery ginger heat · Earthy golden turmeric',
      ro: 'Aciditate vie de lămâie · Ghimbir picant · Turmeric auriu',
    },
    priceEur: 4.9,
    priceRon: 24,
    proteinGrams: 1,
    carbsGrams: 14,
    fatGrams: 0,
    fiberGrams: 1,
    calories: 62,
    prepMinutes: 3,
    glycemicLoad: { en: 'Low GL · 4', ro: 'IG Scăzut · 4' },
    primaryBenefit: { en: 'Immunity & Inflammation', ro: 'Imunitate & Antiinflamator' },
    categories: ['anti-inflammatory', 'gut-reset', 'plant-based'],
    ingredients: {
      en: [
        'Cold-pressed organic ginger root',
        'Fresh raw turmeric rhizome',
        'Freshly squeezed organic lemon juice',
        'Raw Banat acacia honey (trace) & spring water',
        'Freshly cracked black peppercorn',
      ],
      ro: [
        'Rădăcină de ghimbir organic presată la rece',
        'Rizom proaspăt de turmeric crud',
        'Suc proaspăt stors de lămâie organică',
        'Miere crudă de salcâm din Banat (strop) și apă de izvor',
        'Piper negru proaspăt râșnit',
      ],
    },
    allergens: { en: 'None', ro: 'Fără alergeni' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Raw acacia honey from Banat apiaries · Pressed daily at 06:30',
      ro: 'Miere crudă de salcâm din stupinele Banatului · Presat zilnic la 06:30',
    },
    recommendedPairingIds: ['charred-miso-salmon', 'avocado-sweet-potato-bowl'],
  },
  {
    id: 'elderflower-verbena-tonic',
    code: 'DR-02',
    course: 'drinks',
    image: './assets/drinks/elderflower-verbena-tonic.jpg',
    signature: true,
    servingSize: '330 ml',
    name: {
      en: 'Elderflower, Cucumber & Verbena Tonic',
      ro: 'Tonic Botanic de Soc, Castravete & Verbină',
    },
    subtitle: {
      en: 'Sparkling wild elderflower infusion, cold cucumber ribbons, lemon verbena & lime',
      ro: 'Infuzie spumantă de flori de soc, panglici de castravete, verbină & lime proaspăt',
    },
    description: {
      en: 'Delicate wild Banat elderflower blossoms steeped with garden lemon verbena and chilled sparkling spring water, poured over crisp cucumber ribbons with zero refined sugar.',
      ro: 'Flori sălbatice de soc din Banat infuzate cu verbină de grădină și apă minerală fin carbogazoasă, servite cu panglici proaspete de castravete, fără zahăr rafinat.',
    },
    chefNote: {
      en: 'Crafted like a non-alcoholic aperitivo — crisp floral aromatics that elevate sea bass and crudo effortlessly.',
      ro: 'Gândit ca un aperitivo fără alcool — note florale fine care completează perfect bibanul de mare și crudo-ul.',
    },
    tastingNotes: {
      en: 'Crisp elderflower blossom · Cool cucumber · Fine mineral effervescence',
      ro: 'Flori de soc · Castravete răcoritor · Efervescență minerală fină',
    },
    priceEur: 4.5,
    priceRon: 22,
    proteinGrams: 0,
    carbsGrams: 7,
    fatGrams: 0,
    fiberGrams: 0,
    calories: 28,
    prepMinutes: 3,
    glycemicLoad: { en: 'Very Low GL · 2', ro: 'IG Foarte Scăzut · 2' },
    primaryBenefit: { en: 'Botanical Hydration', ro: 'Hidratare Botanică' },
    categories: ['plant-based', 'gut-reset'],
    ingredients: {
      en: [
        'Wild Banat elderflower cold infusion',
        'Fresh garden lemon verbena leaves',
        'Organic crisp cucumber ribbons',
        'Fresh lime juice & sparkling mountain spring water',
      ],
      ro: [
        'Infuzie rece de flori sălbatice de soc din Banat',
        'Frunze proaspete de verbină de grădină',
        'Panglici de castravete organic crocant',
        'Suc proaspăt de lime și apă de izvor carbogazoasă',
      ],
    },
    allergens: { en: 'None', ro: 'Fără alergeni' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Wild elderflower harvested in Caraș hills · Verbena from Giroc',
      ro: 'Flori de soc din dealurile Carașului · Verbină din Giroc',
    },
    recommendedPairingIds: ['crispy-sea-bass', 'burrata-charred-figs'],
  },
  {
    id: 'hibiscus-pomegranate-infusion',
    code: 'DR-03',
    course: 'drinks',
    image: './assets/drinks/hibiscus-pomegranate-infusion.jpg',
    servingSize: '330 ml',
    name: {
      en: 'Hibiscus, Pomegranate & Rosehip Cold Brew',
      ro: 'Infuzie Rece de Hibiscus, Rodie & Măceșe',
    },
    subtitle: {
      en: '14-hour cold-brewed crimson hibiscus, pressed pomegranate, wild rosehip & rosemary',
      ro: 'Hibiscus infuzat la rece 14h, suc de rodie, măceșe sălbatice & rozmarin',
    },
    description: {
      en: 'Ruby-red whole hibiscus petals and wild Carpathian rosehips cold-steeped overnight for wine-like tannic elegance, finished with fresh-pressed pomegranate and a bruised rosemary sprig.',
      ro: 'Petale întregi de hibiscus și măceșe sălbatice infuzate la rece peste noapte pentru o eleganță cu note tanice de vin roșu, completate cu suc de rodie și rozmarin proaspăt.',
    },
    chefNote: {
      en: 'Packed with natural vitamin C and polyphenols — our favourite alcohol-free pairing for seared duck or smoked trout.',
      ro: 'Plin de vitamina C naturală și polifenoli — pairing-ul nostru preferat fără alcool lângă rață sau păstrăv afumat.',
    },
    tastingNotes: {
      en: 'Dry ruby tartness · Pomegranate jewel · Piney rosemary lift',
      ro: 'Aciditate rubinie sec-fructată · Rodie intensă · Notă de rozmarin',
    },
    priceEur: 4.9,
    priceRon: 24,
    proteinGrams: 0,
    carbsGrams: 11,
    fatGrams: 0,
    fiberGrams: 0,
    calories: 46,
    prepMinutes: 3,
    glycemicLoad: { en: 'Low GL · 3', ro: 'IG Scăzut · 3' },
    primaryBenefit: { en: 'Antioxidant Rich', ro: 'Bogat în Antioxidanți' },
    categories: ['plant-based', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Whole organic crimson hibiscus petals',
        'Wild Carpathian rosehips (14h cold brew)',
        'Cold-pressed ruby pomegranate juice',
        'Fresh garden rosemary sprig',
      ],
      ro: [
        'Petale întregi de hibiscus organic',
        'Măceșe sălbatice carpatice (infuzie rece 14h)',
        'Suc presat la rece de rodie',
        'Crenguță proaspătă de rozmarin',
      ],
    },
    allergens: { en: 'None', ro: 'Fără alergeni' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Wild rosehips foraged in Banat hills',
      ro: 'Măceșe sălbatice culese din dealurile Banatului',
    },
    recommendedPairingIds: ['duck-sour-cherry', 'beet-hummus-trout-bowl'],
  },
  {
    id: 'ceremonial-matcha-oat',
    code: 'DR-04',
    course: 'drinks',
    image: './assets/drinks/ceremonial-matcha-oat.jpg',
    signature: true,
    servingSize: '280 ml',
    name: {
      en: 'Ceremonial Uji Matcha & Oat Silk',
      ro: 'Matcha Ceremonială Uji & Lapte de Ovăz',
    },
    subtitle: {
      en: 'First-harvest stone-milled Uji matcha hand-whisked over organic barista oat silk',
      ro: 'Matcha ceremonială de primă recoltă din Uji, bătută manual peste lapte cremos de ovăz',
    },
    description: {
      en: 'Shade-grown first-harvest Japanese Uji matcha whisked with bamboo chasen to a velvety jade micro-foam, layered over chilled zero-oil organic oat milk for calm, jitter-free focus.',
      ro: 'Matcha japoneză de primă recoltă din Uji, bătută cu chasen de bambus până devine catifelată și turnată peste lapte organic de ovăz fără uleiuri rafinate.',
    },
    chefNote: {
      en: 'Rich in natural L-theanine for four hours of steady calm alertness without the coffee spike or crash.',
      ro: 'Bogată în L-teanină naturală pentru patru ore de claritate calmă, fără agitația sau căderea bruscă a cafelei.',
    },
    tastingNotes: {
      en: 'Sweet umami jade tea · Creamy toasted oat · Clean silky finish',
      ro: 'Ceai verde umami fin · Ovăz catifelat · Final curat',
    },
    priceEur: 5.5,
    priceRon: 27,
    proteinGrams: 3,
    carbsGrams: 14,
    fatGrams: 4,
    fiberGrams: 2,
    calories: 105,
    prepMinutes: 4,
    glycemicLoad: { en: 'Low GL · 5', ro: 'IG Scăzut · 5' },
    primaryBenefit: { en: 'Calm L-Theanine Focus', ro: 'Claritate & L-Teanină' },
    categories: ['plant-based', 'anti-inflammatory'],
    ingredients: {
      en: [
        'First-harvest ceremonial Uji matcha (3g)',
        'Organic seed-oil-free barista oat milk',
        'Filtered soft spring water (76°C whisk)',
        'Optional drop of Madagascar vanilla bean',
      ],
      ro: [
        'Matcha ceremonială de primă recoltă Uji (3g)',
        'Lapte organic de ovăz fără uleiuri rafinate',
        'Apă de izvor filtrată (infuzare la 76°C)',
        'Notă subtilă de păstaie de vanilie',
      ],
    },
    allergens: { en: 'Gluten (Oats)', ro: 'Gluten (Ovăz)' },
    allergenKeys: ['gluten'],
    farmOrigin: {
      en: 'Single-estate Uji, Kyoto · Organic European oat milk',
      ro: 'Cultură single-estate Uji, Kyoto · Ovăz organic european',
    },
    recommendedPairingIds: ['truffle-buckwheat-risotto', 'sourdough-avocado-tartine'],
  },
  {
    id: 'seabuckthorn-honey-kombucha',
    code: 'DR-05',
    course: 'drinks',
    image: './assets/drinks/seabuckthorn-honey-kombucha.jpg',
    servingSize: '330 ml',
    name: {
      en: 'Sea-Buckthorn & Raw Honey Kombucha',
      ro: 'Kombucha Artizanală cu Cătină & Miere',
    },
    subtitle: {
      en: 'Small-batch raw probiotic tea fermented with golden Banat sea-buckthorn berries',
      ro: 'Ceai probiotic nepasteurizat, fermentat lent cu cătină aurie de Banat și miere crudă',
    },
    description: {
      en: 'Unpasteurized sencha green tea kombucha second-fermented with cold-crushed Banat sea-buckthorn berries and raw polyfloral honey for crisp natural fizz and living cultures.',
      ro: 'Kombucha nepasteurizată din ceai verde sencha, fermentată secundar cu cătină zdrobită din Banat și miere polifloră crudă pentru efervescență naturală și culturi vii.',
    },
    chefNote: {
      en: 'Unpasteurized and alive — packed with organic acids and sea-buckthorn vitamin C for effortless digestion.',
      ro: 'Nepasteurizată și vie — plină de acizi organici și vitamina C din cătină pentru o digestie impecabilă.',
    },
    tastingNotes: {
      en: 'Tangy golden berry · Crisp champagne bubbles · Delicate honey dry finish',
      ro: 'Cătină vibrantă · Bule fine de șampanie · Final sec-mieros',
    },
    priceEur: 5.2,
    priceRon: 26,
    proteinGrams: 0,
    carbsGrams: 10,
    fatGrams: 0,
    fiberGrams: 0,
    calories: 42,
    prepMinutes: 2,
    glycemicLoad: { en: 'Low GL · 3', ro: 'IG Scăzut · 3' },
    primaryBenefit: { en: 'Live Probiotics', ro: 'Probiotice Vii' },
    categories: ['gut-reset', 'anti-inflammatory', 'plant-based'],
    ingredients: {
      en: [
        'Raw living sencha kombucha culture',
        'Cold-pressed Banat sea-buckthorn berries',
        'Trace raw polyfloral honey (fermented dry)',
        'Spring water',
      ],
      ro: [
        'Cultură vie de kombucha din ceai verde sencha',
        'Cătină organică de Banat presată la rece',
        'Miere polifloră crudă (fermentată sec)',
        'Apă de izvor',
      ],
    },
    allergens: { en: 'None', ro: 'Fără alergeni' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Organic sea-buckthorn orchard near Timișoara · Brewed in-house',
      ro: 'Plantație organică de cătină lângă Timișoara · Fermentat în casă',
    },
    recommendedPairingIds: ['hokkaido-pumpkin-veloute', 'ginger-tofu-edamame-bowl'],
  },

  // =========================================================================
  // IV. HOUSE-MADE SAUCES, OILS & DIPS (4)
  // =========================================================================
  {
    id: 'miso-sesame-emulsion',
    code: 'SC-01',
    course: 'sauces',
    image: './assets/sauces/miso-sesame-emulsion.jpg',
    signature: true,
    servingSize: '60 ml',
    name: {
      en: 'White Miso & Toasted Sesame Emulsion',
      ro: 'Emulsie de Miso Alb & Susan Prăjit',
    },
    subtitle: {
      en: 'Unpasteurized Kyoto-style white miso, roasted sesame oil, rice vinegar & grated ginger',
      ro: 'Miso alb nepasteurizat, ulei de susan prăjit, oțet de orez & ghimbir proaspăt ras',
    },
    description: {
      en: 'Silky umami emulsion whisked in small batches from sweet fermented white miso, toasted sesame, fresh ginger juice, and cold-pressed olive oil — sublime over salmon, tofu, or steamed greens.',
      ro: 'Emulsie catifelată cu umami profund preparată în loturi mici din miso alb fermentat, susan prăjit, suc de ghimbir și ulei extravirgin — ideală peste somon, tofu sau legume.',
    },
    chefNote: {
      en: 'Unpasteurized white miso retains active fermentation enzymes while lending velvety restaurant gloss to any bowl.',
      ro: 'Miso-ul alb nepasteurizat păstrează enzimele active și oferă o textură lucioasă de fine dining oricărui bol.',
    },
    tastingNotes: {
      en: 'Nutty toasted sesame · Sweet savory miso · Bright ginger zing',
      ro: 'Susan prăjit aromat · Miso dulce-sărat · Accent proaspăt de ghimbir',
    },
    priceEur: 2.5,
    priceRon: 12,
    proteinGrams: 3,
    carbsGrams: 5,
    fatGrams: 7,
    fiberGrams: 1,
    calories: 95,
    prepMinutes: 2,
    glycemicLoad: { en: 'Very Low GL · 2', ro: 'IG Foarte Scăzut · 2' },
    primaryBenefit: { en: 'Fermented Umami', ro: 'Umami Fermentat' },
    categories: ['plant-based', 'gut-reset', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Unpasteurized organic white miso',
        'Cold-pressed toasted sesame oil & seeds',
        'Freshly pressed ginger root juice',
        'Brown rice vinegar & extra-virgin olive oil',
      ],
      ro: [
        'Miso alb organic nepasteurizat',
        'Ulei de susan prăjit presat la rece și semințe',
        'Suc proaspăt de rădăcină de ghimbir',
        'Oțet de orez brun și ulei de măsline extravirgin',
      ],
    },
    allergens: { en: 'Soy, Sesame', ro: 'Soia, Susan' },
    allergenKeys: ['soy', 'sesame'],
    farmOrigin: {
      en: 'Whisked fresh every morning in our Timișoara kitchen',
      ro: 'Preparat proaspăt în fiecare dimineață în bucătăria din Timișoara',
    },
    recommendedPairingIds: ['charred-miso-salmon', 'ginger-tofu-edamame-bowl'],
  },
  {
    id: 'wild-garlic-herb-oil',
    code: 'SC-02',
    course: 'sauces',
    image: './assets/sauces/wild-garlic-herb-oil.jpg',
    signature: true,
    servingSize: '60 ml',
    name: {
      en: 'Emerald Wild Garlic & Chive Oil',
      ro: 'Ulei de Leurdă & Arpagic Presat la Rece',
    },
    subtitle: {
      en: 'Cold-infused extra-virgin olive oil with Banat wild garlic, chive & flat-leaf parsley',
      ro: 'Ulei extravirgin infuzat la rece cu leurdă de Banat, arpagic & pătrunjel proaspăt',
    },
    description: {
      en: 'Vivid chlorophyll-green finishing oil blended cold at low RPM with wild Banat garlic leaves, fresh chives, parsley, and single-estate extra-virgin olive oil, then strained through fine linen.',
      ro: 'Ulei verde intens de finisare, blenduit la rece din leurdă de Banat, arpagic, pătrunjel și ulei de măsline extravirgin, filtrat fin prin pânză de in.',
    },
    chefNote: {
      en: 'A single spoonful transforms grilled fish, soups, or warm sourdough with unmistakable green garden perfume.',
      ro: 'O singură linguriță transformă peștele, supele sau pâinea cu maia cu o aromă verde inconfundabilă de grădină.',
    },
    tastingNotes: {
      en: 'Bright green herbs · Gentle wild garlic · Peppery olive oil',
      ro: 'Ierburi verzi proaspete · Leurdă delicată · Ulei de măsline piperat',
    },
    priceEur: 2.5,
    priceRon: 12,
    proteinGrams: 0,
    carbsGrams: 0,
    fatGrams: 14,
    fiberGrams: 0,
    calories: 125,
    prepMinutes: 2,
    glycemicLoad: { en: 'Zero GL · 0', ro: 'IG Zero · 0' },
    primaryBenefit: { en: 'Polyphenol Finish', ro: 'Polifenoli Puri' },
    categories: ['plant-based', 'anti-inflammatory', 'gut-reset'],
    ingredients: {
      en: [
        'Cold-pressed Greek extra-virgin olive oil',
        'Banat wild garlic (ramsons) leaves',
        'Fresh organic chives & flat-leaf parsley',
        'Pinch of mineral sea salt',
      ],
      ro: [
        'Ulei de măsline extravirgin presat la rece',
        'Frunze proaspete de leurdă din Banat',
        'Arpagic organic și pătrunjel proaspăt',
        'Un praf de sare marină minerală',
      ],
    },
    allergens: { en: 'None', ro: 'Fără alergeni' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Wild herbs from Banat hills & Giroc greenhouse',
      ro: 'Leurdă din dealurile Banatului & ierburi din Giroc',
    },
    recommendedPairingIds: ['crispy-sea-bass', 'truffle-buckwheat-risotto'],
  },
  {
    id: 'lemon-tahini-sumac',
    code: 'SC-03',
    course: 'sauces',
    image: './assets/sauces/lemon-tahini-sumac.jpg',
    servingSize: '60 ml',
    name: {
      en: 'Whipped Lemon Tahini & Sumac Cream',
      ro: 'Cremă de Tahini cu Lămâie & Sumac',
    },
    subtitle: {
      en: 'Stone-ground raw sesame tahini whipped cloud-light with lemon juice, garlic & crimson sumac',
      ro: 'Tahini crud măcinat pe piatră, bătut fin cu lămâie, usturoi copt & sumac rubiniu',
    },
    description: {
      en: 'Artisan unhulled sesame tahini whipped with ice water, fresh lemon juice, sweet roasted garlic, and topped with tart crimson sumac and olive oil.',
      ro: 'Tahini artizanal din susan integral, bătut cu apă rece, suc proaspăt de lămâie și usturoi copt, desăvârșit cu sumac aromat și ulei extravirgin.',
    },
    chefNote: {
      en: 'Rich in plant calcium and healthy lignans — effortlessly bridges roasted vegetables, flatbreads, and pasture chicken.',
      ro: 'Bogat în calciu vegetal și grăsimi sănătoase — leagă impecabil legumele coapte, lipia și puiul de pășune.',
    },
    tastingNotes: {
      en: 'Cloud-soft sesame · Bright lemon lift · Tangy berry-like sumac',
      ro: 'Susan aerat · Lămâie proaspătă · Sumac ușor acrișor',
    },
    priceEur: 2.3,
    priceRon: 11,
    proteinGrams: 4,
    carbsGrams: 4,
    fatGrams: 10,
    fiberGrams: 2,
    calories: 118,
    prepMinutes: 2,
    glycemicLoad: { en: 'Very Low GL · 1', ro: 'IG Foarte Scăzut · 1' },
    primaryBenefit: { en: 'Mineral Calcium', ro: 'Calciu & Minerale' },
    categories: ['plant-based', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Stone-ground organic sesame tahini',
        'Freshly squeezed organic lemon juice',
        'Slow-roasted garlic clove',
        'Crushed crimson sumac & cold-pressed olive oil',
      ],
      ro: [
        'Tahini organic măcinat pe piatră',
        'Suc proaspăt stors de lămâie',
        'Usturoi copt lent',
        'Sumac rubiniu și ulei de măsline extravirgin',
      ],
    },
    allergens: { en: 'Sesame', ro: 'Susan' },
    allergenKeys: ['sesame'],
    farmOrigin: {
      en: 'Whipped to order in our Timișoara kitchen',
      ro: 'Bătut proaspăt în bucătăria noastră din Timișoara',
    },
    recommendedPairingIds: ['fire-roasted-pasture-chicken', 'avocado-sweet-potato-bowl'],
  },
  {
    id: 'fermented-chili-honey',
    code: 'SC-04',
    course: 'sauces',
    image: './assets/sauces/fermented-chili-honey.jpg',
    signature: true,
    servingSize: '60 ml',
    name: {
      en: 'Fermented Chili & Raw Banat Honey Glaze',
      ro: 'Glazură de Chili Fermentat & Miere de Banat',
    },
    subtitle: {
      en: '30-day lacto-fermented red chilies infused in raw Banat linden honey & apple cider vinegar',
      ro: 'Ardei iuți lacto-fermentați 30 zile în miere crudă de tei din Banat & oțet de mere',
    },
    description: {
      en: 'Wild lacto-fermented red chilies steeped slowly in raw Banat linden honey with crushed Aleppo flakes and raw cider vinegar — a hypnotic sweet-heat glaze for squash, burrata, or sourdough.',
      ro: 'Ardei iuți roșii lacto-fermentați natural în miere crudă de tei din Banat, cu fulgi Aleppo și oțet crud de mere — un echilibru hipnotic dulce-picant.',
    },
    chefNote: {
      en: 'Gentle slow-building warmth rather than harsh heat; elevates creamy cheeses, avocado toast, and roasted pumpkin.',
      ro: 'Căldură rafinată care se deschide treptat; absolut spectaculoasă pe burrata, tartine cu avocado sau dovleac copt.',
    },
    tastingNotes: {
      en: 'Floral linden honey · Fruity fermented chili · Bright tangy finish',
      ro: 'Miere florală de tei · Chili fermentat fructat · Final ușor acid',
    },
    priceEur: 2.7,
    priceRon: 13,
    proteinGrams: 0,
    carbsGrams: 16,
    fatGrams: 0,
    fiberGrams: 0,
    calories: 64,
    prepMinutes: 2,
    glycemicLoad: { en: 'Low GL · 6', ro: 'IG Scăzut · 6' },
    primaryBenefit: { en: 'Metabolic Spark', ro: 'Impuls Metabolic' },
    categories: ['gut-reset', 'anti-inflammatory'],
    ingredients: {
      en: [
        'Raw unheated Banat linden honey',
        '30-day lacto-fermented garden red chilies',
        'Crushed Aleppo pepper flakes',
        'Raw organic apple cider vinegar',
      ],
      ro: [
        'Miere crudă neîncălzită de tei din Banat',
        'Ardei iuți roșii lacto-fermentați 30 de zile',
        'Fulgi de ardei Aleppo',
        'Oțet crud organic de mere',
      ],
    },
    allergens: { en: 'None', ro: 'Fără alergeni' },
    allergenKeys: [],
    farmOrigin: {
      en: 'Linden honey from Timiș apiaries · Chilies from Dumbrăvița',
      ro: 'Miere de tei din stupinele Timiș · Ardei din Dumbrăvița',
    },
    recommendedPairingIds: ['burrata-charred-figs', 'sourdough-avocado-tartine'],
  },

  // =========================================================================
  // V. SIGNATURE BOTANICAL SWEET (1)
  // =========================================================================
  {
    id: 'buckwheat-fig-tartlet',
    code: 'DS-01',
    course: 'desserts',
    image: './assets/desserts/buckwheat-fig-tartlet.jpg',
    signature: true,
    servingSize: '155 g',
    name: {
      en: 'Buckwheat Pastry, Whipped Ricotta & Honey Fig Tart',
      ro: 'Tartă de Hrișcă cu Ricotta, Smochine & Miere',
    },
    subtitle: {
      en: 'Crisp toasted buckwheat shell, sheep ricotta cloud, fresh dark figs & wild thyme honey',
      ro: 'Crustă crocantă de hrișcă, ricotta fină de oaie, smochine proaspete & miere cu cimbru',
    },
    description: {
      en: 'Nutty gluten-free toasted buckwheat shortcrust filled with lemon-zested Banat sheep ricotta, fanned ripe purple figs, a ribbon of raw wildflower honey, and fresh thyme leaves.',
      ro: 'Crustă fragedă din făină de hrișcă fără gluten, umplută cu ricotta cremoasă de oaie cu coajă de lămâie, smochine proaspete, miere crudă polifloră și cimbru sălbatic.',
    },
    chefNote: {
      en: 'Baked in small morning runs so the toasted buckwheat shell stays delicately crisp beneath cool ricotta.',
      ro: 'Coaptă în tranșe mici dimineața, astfel încât crusta de hrișcă rămâne crocantă sub ricotta rece.',
    },
    tastingNotes: {
      en: 'Toasted nutty pastry · Bright lemon ricotta · Honeyed fresh fig',
      ro: 'Crustă aromată de hrișcă · Ricotta cu lămâie · Smochine cu miere',
    },
    priceEur: 7.5,
    priceRon: 37,
    proteinGrams: 9,
    carbsGrams: 28,
    fatGrams: 13,
    fiberGrams: 5,
    calories: 265,
    prepMinutes: 5,
    glycemicLoad: { en: 'Low GL · 7', ro: 'IG Scăzut · 7' },
    primaryBenefit: { en: 'Artisan Sweet Balance', ro: 'Desert Artizanal Echilibrat' },
    categories: ['anti-inflammatory'],
    ingredients: {
      en: [
        'Stone-milled organic toasted buckwheat crust',
        'Whipped artisan Banat sheep ricotta',
        'Ripe sliced dark figs & lemon zest',
        'Raw Banat wildflower honey & wild thyme',
      ],
      ro: [
        'Crustă artizanală din făină organică de hrișcă',
        'Ricotta proaspătă de oaie din Banat',
        'Smochine proaspete și coajă de lămâie',
        'Miere crudă polifloră din Banat și cimbru sălbatic',
      ],
    },
    allergens: { en: 'Dairy, Eggs', ro: 'Lactate, Ouă' },
    allergenKeys: ['dairy', 'eggs'],
    farmOrigin: {
      en: 'Sheep dairy & honey from Banat family farms',
      ro: 'Lactate de oaie și miere din ferme de familie din Banat',
    },
    recommendedPairingIds: ['seabuckthorn-honey-kombucha', 'ceremonial-matcha-oat'],
  },
];

export const ALL_MENU_ITEMS: Dish[] = DISHES;

export function getItemById(id: string): Dish | undefined {
  return ALL_MENU_ITEMS.find((item) => item.id === id);
}

export const TASTING_MOODS: TastingMood[] = [
  {
    id: 'focus',
    label: { en: 'Deep Focus', ro: 'Claritate Mentală' },
    subtitle: {
      en: 'Omega-3 & L-theanine harmony for sharp afternoons with zero crash.',
      ro: 'Armonie Omega-3 & L-teanină pentru după-amieze clare, fără cădere de energie.',
    },
    sommelierNote: {
      en: 'Clean marine or forest polyphenols paired with bright green botanicals keep glucose flat and focus luminous.',
      ro: 'Polifenoli curați alături de note botanice verzi mențin glicemia stabilă și mintea limpede ore întregi.',
    },
    pairings: {
      omnivore: {
        plateId: 'crispy-sea-bass',
        sauceId: 'wild-garlic-herb-oil',
        drinkId: 'ceremonial-matcha-oat',
      },
      pescatarian: {
        plateId: 'charred-miso-salmon',
        sauceId: 'miso-sesame-emulsion',
        drinkId: 'ceremonial-matcha-oat',
      },
      'plant-based': {
        plateId: 'truffle-buckwheat-risotto',
        sauceId: 'wild-garlic-herb-oil',
        drinkId: 'ceremonial-matcha-oat',
      },
    },
  },
  {
    id: 'recovery',
    label: { en: 'Active Recovery', ro: 'Refacere & Forță' },
    subtitle: {
      en: 'High bioavailable protein, anti-inflammatory roots & mineral hydration.',
      ro: 'Proteină completă, rădăcinoase antiinflamatoare și hidratare minerală.',
    },
    sommelierNote: {
      en: 'High-leucine complete protein anchored by live-fire aromatics and cold-pressed ginger to calm post-session fatigue.',
      ro: 'Proteină completă susținută de arome de jar și ghimbir presat la rece pentru o refacere rapidă.',
    },
    pairings: {
      omnivore: {
        plateId: 'fire-roasted-pasture-chicken',
        sauceId: 'lemon-tahini-sumac',
        drinkId: 'ginger-turmeric-elixir',
      },
      pescatarian: {
        plateId: 'beet-hummus-trout-bowl',
        sauceId: 'wild-garlic-herb-oil',
        drinkId: 'ginger-turmeric-elixir',
      },
      'plant-based': {
        plateId: 'ginger-tofu-edamame-bowl',
        sauceId: 'miso-sesame-emulsion',
        drinkId: 'ginger-turmeric-elixir',
      },
    },
  },
  {
    id: 'restorative',
    label: { en: 'Light & Gut Reset', ro: 'Ușor & Digestie Calmă' },
    subtitle: {
      en: 'Warm prebiotic fibers, living kombucha & gentle botanical oils.',
      ro: 'Fibre prebiotice calde, kombucha vie și uleiuri botanice blânde.',
    },
    sommelierNote: {
      en: 'Roasted squash, prebiotic roots, and living sea-buckthorn cultures restore calm digestion from the very first spoonful.',
      ro: 'Dovleac copt, fibre prebiotice și culturi vii de cătină oferă o senzație de ușurință încă de la prima lingură.',
    },
    pairings: {
      omnivore: {
        plateId: 'burrata-charred-figs',
        sauceId: 'fermented-chili-honey',
        drinkId: 'seabuckthorn-honey-kombucha',
      },
      pescatarian: {
        plateId: 'crispy-sea-bass',
        sauceId: 'wild-garlic-herb-oil',
        drinkId: 'elderflower-verbena-tonic',
      },
      'plant-based': {
        plateId: 'hokkaido-pumpkin-veloute',
        sauceId: 'fermented-chili-honey',
        drinkId: 'seabuckthorn-honey-kombucha',
      },
    },
  },
  {
    id: 'indulgence',
    label: { en: 'Evening Table', ro: 'Cină de Colecție' },
    subtitle: {
      en: 'Slow-rendered comfort, ruby hibiscus tannins & honeyed fig finish.',
      ro: 'Gust profund de seară, hibiscus rubiniu și un final rafinat cu smochine.',
    },
    sommelierNote: {
      en: 'Built for unhurried candlelight — rich culinary depth with the clean, effortless morning-after feeling.',
      ro: 'Gândit pentru seri fără grabă — profunzime gastronomică autentică și senzație de lejeritate a doua zi.',
    },
    pairings: {
      omnivore: {
        plateId: 'duck-sour-cherry',
        sauceId: 'fermented-chili-honey',
        drinkId: 'hibiscus-pomegranate-infusion',
        dessertId: 'buckwheat-fig-tartlet',
      },
      pescatarian: {
        plateId: 'charred-miso-salmon',
        sauceId: 'miso-sesame-emulsion',
        drinkId: 'elderflower-verbena-tonic',
        dessertId: 'buckwheat-fig-tartlet',
      },
      'plant-based': {
        plateId: 'truffle-buckwheat-risotto',
        sauceId: 'wild-garlic-herb-oil',
        drinkId: 'hibiscus-pomegranate-infusion',
        dessertId: 'buckwheat-fig-tartlet',
      },
    },
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'timisoara',
    name: 'Timișoara',
    shortLabel: 'TIMIȘOARA',
    etaMinutes: 16,
    neighborhoods: {
      en: 'Piața Unirii · Cetate · Iosefin · ISHO · Iulius Town · Elisabetin · Fabric',
      ro: 'Piața Unirii · Cetate · Iosefin · ISHO · Iulius Town · Elisabetin · Fabric',
    },
    hubLabel: {
      en: 'Flagship Pass · Cetate, Timișoara',
      ro: 'Bucătăria Timișoara · Cetate',
    },
    hours: '08:00 – 22:00',
    image: './assets/zones/timisoara-square.jpg',
    dailyCapacity: {
      en: 'Electric courier fleet · Hot stone-lined thermal boxes',
      ro: 'Flotă electrică dedicată · Cutii termo-ceramice calde',
    },
    localHighlight: {
      en: 'Direct 14–18 minute drop to offices in ISHO, Iulius Town, and historic Cetate homes.',
      ro: 'Livrare directă în 14–18 minute către birourile din ISHO, Iulius Town și zona Cetate.',
    },
    partnerFarms: {
      en: 'Iosefin sourdough bakery & Timiș organic vegetable cooperative',
      ro: 'Brutăria cu maia din Iosefin & cooperativa legumicolă organică Timiș',
    },
    coordinates: '45.7580° N · 21.2290° E',
  },
  {
    id: 'giroc',
    name: 'Giroc',
    shortLabel: 'GIROC',
    etaMinutes: 19,
    neighborhoods: {
      en: 'Giroc Centru · Calea Martirilor · Chișoda · Cartierul Planete',
      ro: 'Giroc Centru · Calea Martirilor · Chișoda · Cartierul Planete',
    },
    hubLabel: {
      en: 'South Dispatch Point · Calea Timișoarei',
      ro: 'Punct Livrare Sud · Calea Timișoarei',
    },
    hours: '08:30 – 21:30',
    image: './assets/zones/giroc-greenhouse.jpg',
    dailyCapacity: {
      en: 'Dedicated south-corridor electric fleet · Zero batch stacking',
      ro: 'Flotă electrică dedicată coridorului de sud · Livrare directă',
    },
    localHighlight: {
      en: 'Home to our partner microgreens greenhouse — harvested two hours before lunch service.',
      ro: 'Acasă pentru sera noastră parteneră de micro-lăstari — culeși cu două ore înainte de prânz.',
    },
    partnerFarms: {
      en: 'Giroc urban microgreens & heirloom herb growers',
      ro: 'Sera de micro-lăstari și ierburi aromatice din Giroc',
    },
    coordinates: '45.6996° N · 21.2392° E',
  },
  {
    id: 'dumbravita',
    name: 'Dumbrăvița',
    shortLabel: 'DUMBRĂVIȚA',
    etaMinutes: 18,
    neighborhoods: {
      en: 'Zona Nord · Pădurea Verde · Bulevardul Petre Țuțea · Cartier Rezidențial',
      ro: 'Zona Nord · Pădurea Verde · Bulevardul Petre Țuțea · Cartier Rezidențial',
    },
    hubLabel: {
      en: 'North Dispatch Point · Bd. Petre Țuțea',
      ro: 'Punct Livrare Nord · Bd. Petre Țuțea',
    },
    hours: '08:00 – 22:00',
    image: './assets/zones/dumbravita-forest.jpg',
    dailyCapacity: {
      en: 'Scheduled family dinner windows & instant lunch drop',
      ro: 'Ferestre programate pentru cine de familie & livrare rapidă la prânz',
    },
    localHighlight: {
      en: 'Preferred zone for Daily Ritual family subscriptions — doorstep delivery before 19:00.',
      ro: 'Zona preferată pentru abonamentele de familie Daily Ritual — la ușă înainte de ora 19:00.',
    },
    partnerFarms: {
      en: 'Dumbrăvița solar-heated heirloom tomato & greens farms',
      ro: 'Solarii locale din Dumbrăvița pentru roșii heirloom și salate',
    },
    coordinates: '45.8001° N · 21.2464° E',
  },
  {
    id: 'mosnita',
    name: 'Moșnița',
    shortLabel: 'MOȘNIȚA',
    etaMinutes: 20,
    neighborhoods: {
      en: 'Moșnița Nouă · Moșnița Veche · Urseni · Albina',
      ro: 'Moșnița Nouă · Moșnița Veche · Urseni · Albina',
    },
    hubLabel: {
      en: 'East Garden Hub · Calea Moșniței',
      ro: 'Punct Livrare Est · Calea Moșniței',
    },
    hours: '09:00 – 21:30',
    image: './assets/zones/mosnita-farm.jpg',
    dailyCapacity: {
      en: 'Thermal stoneware transport preserving 68°C serving heat',
      ro: 'Transport termo-ceramic care păstrează 68°C la servire',
    },
    localHighlight: {
      en: 'Source of our pasture eggs and organic ruby beetroots — zero long-haul cold storage.',
      ro: 'Sursa ouălor de țară și a sfeclei roșii organice — zero depozitare frigorifică lungă.',
    },
    partnerFarms: {
      en: 'Moșnița free-range poultry & root vegetable family farms',
      ro: 'Ferme de familie din Moșnița pentru ouă libere și rădăcinoase',
    },
    coordinates: '45.7186° N · 21.3264° E',
  },
  {
    id: 'ghiroda',
    name: 'Ghiroda',
    shortLabel: 'GHIRODA',
    etaMinutes: 19,
    neighborhoods: {
      en: 'Ghiroda · Giarmata-Vii · Calea Lugojului · Zona Aeroport',
      ro: 'Ghiroda · Giarmata-Vii · Calea Lugojului · Zona Aeroport',
    },
    hubLabel: {
      en: 'East-Airport Dispatch · Calea Lugojului',
      ro: 'Punct Livrare Aeroport · Calea Lugojului',
    },
    hours: '08:30 – 21:30',
    image: './assets/zones/ghiroda-orchard.jpg',
    dailyCapacity: {
      en: 'Fast business-park & residential drop along Calea Lugojului',
      ro: 'Livrare rapidă în parcurile de birouri și zonele rezidențiale',
    },
    localHighlight: {
      en: 'Direct farm-gate supply of heirloom parsnips, quail eggs, and seasonal orchard fruit.',
      ro: 'Aprovizionare directă de la fermă cu păstârnac, ouă de prepeliță și fructe de livadă.',
    },
    partnerFarms: {
      en: 'Ghiroda family orchards & organic root-crop plots',
      ro: 'Livezi de familie și culturi organice din Ghiroda',
    },
    coordinates: '45.7745° N · 21.3095° E',
  },
];

export const RITUAL_STEPS: RitualStep[] = [
  {
    number: '01',
    timeWindow: { en: '05:30 · BANAT HARVEST', ro: '05:30 · RECOLTĂ BANAT' },
    title: {
      en: 'Morning-Cut Organic Produce',
      ro: 'Ingrediente Organice Culese în Zori',
    },
    detail: {
      en: 'Every morning begins with direct farm crates arriving from Giroc, Dumbrăvița, Moșnița, and Ghiroda — zero seed oils, zero added hormones, zero chemical preservatives.',
      ro: 'Fiecare dimineață începe cu lăzi proaspete direct din Giroc, Dumbrăvița, Moșnița și Ghiroda — zero uleiuri rafinate, zero hormoni, zero conservanți.',
    },
    metric: { en: '100% Organic Produce', ro: '100% Ingrediente Organice' },
  },
  {
    number: '02',
    timeWindow: { en: 'LIVE PASS · TO ORDER', ro: 'LA COMANDĂ · FOC VIU' },
    title: {
      en: 'Chef-Plated From Scratch',
      ro: 'Gătit pe Loc de Chefi',
    },
    detail: {
      en: 'Nothing sits in plastic meal-prep tubs. Your wild salmon, sea bass, or pasture chicken hits cast iron the moment your ticket prints on our kitchen pass.',
      ro: 'Nimic nu stă în caserole reci de plastic. Somonul sălbatic, bibanul sau puiul de pășune intră pe fontă în secunda în care comanda ajunge la bucătărie.',
    },
    metric: { en: '0 Plastic Reheat Boxes', ro: '0 Caserole Reîncălzite' },
  },
  {
    number: '03',
    timeWindow: { en: '< 20 MIN · 5 ZONES', ro: '< 20 MIN · 5 ZONE' },
    title: {
      en: 'Thermal Ceramic Dispatch',
      ro: 'Livrare Termo-Ceramică în 20 Min',
    },
    detail: {
      en: 'Electric couriers carry compostable thermal-insulated bowls straight to Timișoara, Giroc, Dumbrăvița, Moșnița, and Ghiroda — arriving crisp and hot.',
      ro: 'Curierii noștri electrici livrează în boluri termoizolante compostabile direct în Timișoara, Giroc, Dumbrăvița, Moșnița și Ghiroda — fierbinte și crocant.',
    },
    metric: { en: '18 min Avg Dispatch', ro: '18 min Medie Livrare' },
  },
  {
    number: '04',
    timeWindow: { en: '365 DAYS · FLEXIBLE', ro: '365 ZILE · FLEXIBIL' },
    title: {
      en: 'Effortless Daily Rhythm',
      ro: 'Ritm Zilnic Fără Efort',
    },
    detail: {
      en: 'Order single dishes whenever hunger strikes, or lock a flexible monthly subscription with pause-any-day freedom and custom macro preferences.',
      ro: 'Comandă preparate individuale ori de câte ori vrei, sau alege un abonament flexibil pe care îl poți pune pe pauză în orice zi, adaptat macro-urilor tale.',
    },
    metric: { en: 'Pause or Swap Anytime', ro: 'Pauză sau Schimb Oricând' },
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: { en: 'Tasting Pass', ro: 'Tasting Pass' },
    tagline: {
      en: 'Zero commitment — explore today’s seasonal menu on demand.',
      ro: 'Fără angajament — descoperă meniul zilnic ori de câte ori ai poftă.',
    },
    mealsPerMonth: 1,
    mealsPerWeek: 1,
    monthlyEur: 14.9,
    monthlyRon: 74,
    weeklyEur: 14.9,
    weeklyRon: 74,
    perMealEur: 14.9,
    perMealRon: 74,
    features: {
      en: [
        'Single chef-crafted dish on demand',
        'Order daily 08:00 – 22:00 across all 5 zones',
        'Full tabular macro & farm provenance sheet',
        'Free thermal delivery on orders of 2+ plates',
      ],
      ro: [
        'Comandă individuală preparată pe loc',
        'Livrare zilnică 08:00 – 22:00 în toate cele 5 zone',
        'Fișă completă de macro-nutrienți și proveniență',
        'Livrare gratuită la comenzi de minimum 2 preparate',
      ],
    },
  },
  {
    id: 'pro',
    name: { en: 'Workweek Rhythm', ro: 'Ritm Săptămânal' },
    tagline: {
      en: 'Built for demanding workdays in Timișoara without cooking stress.',
      ro: 'Creat pentru zilele intense de muncă din Timișoara, fără grija gătitului.',
    },
    mealsPerMonth: 10,
    mealsPerWeek: 3,
    monthlyEur: 135,
    monthlyRon: 670,
    weeklyEur: 41,
    weeklyRon: 204,
    perMealEur: 13.5,
    perMealRon: 67,
    features: {
      en: [
        '10 organic chef meals / month (or 3 / week)',
        'Free priority delivery in Timișoara, Giroc, Dumbrăvița, Moșnița & Ghiroda',
        'Early access to weekly seasonal chef specials & house sauces',
        'Pause, skip, or roll over unused meals anytime',
      ],
      ro: [
        '10 mese organice / lună (sau 3 / săptămână)',
        'Livrare gratuită în Timișoara, Giroc, Dumbrăvița, Moșnița & Ghiroda',
        'Acces prioritar la preparatele săptămânale și sosurile casei',
        'Pauză sau reportare gratuită pentru mesele nefolosite',
      ],
    },
  },
  {
    id: 'ritual',
    name: { en: 'Daily Ritual', ro: 'Ritual Zilnic' },
    tagline: {
      en: 'Complete 365-day restorative nourishment with priority 16-minute pass.',
      ro: 'Nutriție restaurativă 365 de zile cu prioritate pe pass și livrare rapidă.',
    },
    mealsPerMonth: 30,
    mealsPerWeek: 7,
    monthlyEur: 369,
    monthlyRon: 1830,
    weeklyEur: 89,
    weeklyRon: 442,
    perMealEur: 12.3,
    perMealRon: 61,
    highlighted: true,
    features: {
      en: [
        '1 chef-plated organic meal every single day (30 / month)',
        'Priority thermal dispatch (< 18 min target window)',
        'Personal allergen & macro goal calibration',
        'Complimentary daily ginger-turmeric morning elixir & house sauce',
      ],
      ro: [
        '1 masă organică gătită de chef în fiecare zi (30 / lună)',
        'Prioritate la livrare termo-ceramică (țintă < 18 min)',
        'Calibrare personală de alergeni și obiectiv nutrițional',
        'Elixir matinal de ghimbir-turmeric și sos al casei incluse zilnic',
      ],
    },
  },
];

export const DINER_NOTES: DinerNote[] = [
  {
    id: 'note-1',
    dishId: 'charred-miso-salmon',
    quote: {
      en: 'After launching our product team near ISHO, ordering junk food was wrecking my afternoons. food-heals arrives in 16 minutes hot in stoneware-grade thermal boxes — the charred wild salmon tastes like a Friday dinner, not a diet.',
      ro: 'După ce am mutat echipa lângă ISHO, comenzile de fast-food îmi distrugeau după-amiezile. food-heals ajunge în 16 minute fierbinte — somonul sălbatic cu miso are gust de cină la restaurant, nu de regim.',
    },
    author: 'Andrei M.',
    zone: 'Timișoara · ISHO',
    favoriteDish: {
      en: 'Charred Wild Salmon & Broccolini',
      ro: 'Somon Sălbatic cu Miso & Broccolini',
    },
  },
  {
    id: 'note-2',
    dishId: 'crispy-sea-bass',
    quote: {
      en: 'Living in Dumbrăvița, most delivery services show up lukewarm and soggy. Having crisp sea bass, wild-garlic oil and elderflower tonic arrive steaming before 19:00 transformed weeknight dinners for our whole family.',
      ro: 'Locuind în Dumbrăvița, majoritatea livrărilor ajungeau călduțe. Să primim bibanul crocant, uleiul de leurdă și tonicul de soc înainte de 19:00 ne-a schimbat complet cinele în familie.',
    },
    author: 'Ioana & Radu P.',
    zone: 'Dumbrăvița',
    favoriteDish: {
      en: 'Crispy Sea Bass & Parsnip Velouté',
      ro: 'Biban de Mare Crocant & Velouté de Păstârnac',
    },
  },
  {
    id: 'note-3',
    dishId: 'duck-sour-cherry',
    quote: {
      en: 'Every macro, farm origin, and allergen is right there in plain sight — zero seed oils, house-made sauces, and real cold-pressed elixirs. Between training sessions in Giroc, Workweek Rhythm saves me ten hours every week.',
      ro: 'Fiecare gram de proteină, proveniența fermei și alergenii sunt la vedere — zero uleiuri rafinate, sosuri făcute în casă și elixiruri reale. Între antrenamente în Giroc, abonamentul îmi economisește zece ore pe săptămână.',
    },
    author: 'Cătălin D.',
    zone: 'Giroc',
    favoriteDish: {
      en: 'Seared Duck Breast & Sour Cherry',
      ro: 'Piept de Rață & Jus de Vișine',
    },
  },
];

export const COURSE_LABELS: Record<
  MenuCourse,
  { label: BilingualText; numeral: string; shortNote: BilingualText }
> = {
  all: {
    numeral: '00',
    label: { en: 'Complete Menu', ro: 'Meniu Complet' },
    shortNote: {
      en: 'Every course from dawn harvest to candlelit close.',
      ro: 'Fiecare fel, de la recolta zorilor la finalul de seară.',
    },
  },
  plates: {
    numeral: 'I',
    label: { en: 'Seasonal Plates', ro: 'Preparate Principale' },
    shortNote: {
      en: 'Cooked to order over cast iron & live fire.',
      ro: 'Gătite pe loc pe fontă și foc viu.',
    },
  },
  starters: {
    numeral: 'II',
    label: { en: 'Starters & Crudo', ro: 'Aperitive & Crudo' },
    shortNote: {
      en: 'Small plates designed to awaken the palate.',
      ro: 'Farfurii mici gândite să trezească gustul.',
    },
  },
  drinks: {
    numeral: 'III',
    label: { en: 'Elixirs & Drinks', ro: 'Băuturi & Elixiruri' },
    shortNote: {
      en: 'Cold-pressed roots, wild botanical tonics & living kombucha.',
      ro: 'Rădăcinoase presate la rece, tonice botanice și kombucha vie.',
    },
  },
  sauces: {
    numeral: 'IV',
    label: { en: 'House Sauces & Oils', ro: 'Sosuri & Uleiuri' },
    shortNote: {
      en: 'Small-batch emulsions, infused oils & ferments — zero seed oils.',
      ro: 'Emulsii, uleiuri infuzate și fermentații în loturi mici — zero uleiuri rafinate.',
    },
  },
  desserts: {
    numeral: 'V',
    label: { en: 'Botanical Sweets', ro: 'Deserturi Botanice' },
    shortNote: {
      en: 'Refined-sugar-free pastry, cacao & Banat orchard fruit.',
      ro: 'Patiserie fără zahăr rafinat, cacao pură și fructe de livadă.',
    },
  },
};

export const ALLERGEN_LABELS: Record<AllergenKey, BilingualText> = {
  gluten: { en: 'Gluten-free', ro: 'Fără gluten' },
  dairy: { en: 'Dairy-free', ro: 'Fără lactate' },
  nuts: { en: 'Nut-free', ro: 'Fără nuci' },
  soy: { en: 'Soy-free', ro: 'Fără soia' },
  fish: { en: 'Fish-free', ro: 'Fără pește' },
  eggs: { en: 'Egg-free', ro: 'Fără ouă' },
  sesame: { en: 'Sesame-free', ro: 'Fără susan' },
};

export const UI_COPY = {
  skipToContent: {
    en: 'Skip to main content',
    ro: 'Sari la conținutul principal',
  },
  nav: {
    menu: { en: 'Menu', ro: 'Meniu' },
    tasting: { en: 'Tasting', ro: 'Degustare' },
    ritual: { en: 'Ritual', ro: 'Ritual' },
    zones: { en: 'Zones', ro: 'Zone' },
    plans: { en: 'Plans', ro: 'Abonamente' },
    concierge: { en: 'Concierge', ro: 'Contact' },
    bag: { en: 'Bag', ro: 'Coș' },
    openMenu: { en: 'Open navigation menu', ro: 'Deschide meniul' },
    closeMenu: { en: 'Close navigation menu', ro: 'Închide meniul' },
    primaryNavAria: { en: 'Primary navigation', ro: 'Navigație principală' },
    mobileNavAria: { en: 'Mobile navigation', ro: 'Navigație mobilă' },
    languageAria: { en: 'Language switcher', ro: 'Schimbă limba' },
  },
  hero: {
    signatureTag: { en: "Chef's Signature", ro: 'Semnătura Chefului' },
    quickAdd: { en: '+ Add', ro: '+ Adaugă' },
    added: { en: 'Added', ro: 'Adăugat' },
    headlineLine1: { en: 'Food That Restores,', ro: 'Mâncare Care Vindecă,' },
    headlineLine2: { en: 'Plated in 20 Minutes.', ro: 'Gătită în 20 de Minute.' },
    subcopy: {
      en: '100% organic seasonal dishes cooked to order by local chefs across Timișoara, Giroc, Dumbrăvița, Moșnița & Ghiroda.',
      ro: 'Preparate 100% organice de sezon, gătite la comandă de chefi locali în Timișoara, Giroc, Dumbrăvița, Moșnița și Ghiroda.',
    },
    primaryCta: { en: "Order Today's Menu", ro: 'Comandă Meniul de Azi' },
    secondaryCta: { en: 'Explore Plans', ro: 'Vezi Abonamentele' },
    organicBadge: { en: 'ORGANIC', ro: 'ORGANIC' },
    proteinUnit: { en: 'Protein', ro: 'Proteine' },
    prevDish: { en: 'Previous signature dish', ro: 'Preparatul anterior' },
    nextDish: { en: 'Next signature dish', ro: 'Preparatul următor' },
  },
  menu: {
    heading: { en: "Today's Harvest Menu", ro: 'Meniul Recoltei de Azi' },
    subtitle: {
      en: 'Cooked fresh to order in Timișoara. Click any plate for full organic farm provenance, macros, and pairings.',
      ro: 'Gătit proaspăt la comandă în Timișoara. Deschide orice farfurie pentru proveniență, macro-uri și recomandări de pairing.',
    },
    filters: {
      all: { en: 'All', ro: 'Toate' },
      'anti-inflammatory': { en: 'Anti-Inflammatory', ro: 'Antiinflamator' },
      'high-protein': { en: 'High Protein', ro: 'Bogat în Proteine' },
      'gut-reset': { en: 'Gut Reset', ro: 'Digestie Ușoară' },
      'plant-based': { en: 'Plant-Based', ro: 'Vegetal' },
    } as Record<DietaryCategory, BilingualText>,
    sortLabel: { en: 'Sort', ro: 'Sortează' },
    sortOptions: {
      curated: { en: 'Chef Order', ro: 'Recomandate' },
      protein: { en: 'Highest Protein', ro: 'Cele mai multe proteine' },
      fastest: { en: 'Fastest Prep', ro: 'Cel mai rapid' },
      calories: { en: 'Lightest kcal', ro: 'Cele mai puține kcal' },
      price: { en: 'Price: Low to High', ro: 'Preț crescător' },
    },
    inspect: { en: 'Details', ro: 'Detalii' },
    orderBtn: { en: 'Order', ro: 'Adaugă' },
    inBag: { en: 'in bag', ro: 'în coș' },
    prepUnit: { en: 'prep', ro: 'timp' },
    filtersAria: { en: 'Dietary filters', ro: 'Filtre nutriționale' },
    coursesAria: { en: 'Menu courses', ro: 'Categorii meniu' },
    emptyFilter: {
      en: 'No items match this combination. Reset filters to view today’s full menu.',
      ro: 'Niciun preparat nu corespunde combinației. Resetează filtrele pentru întregul meniu.',
    },
    resetFilter: { en: 'Show full menu', ro: 'Arată tot meniul' },
  },
  ritual: {
    heading: {
      en: 'From Dawn Harvest to Your Table in 20 Minutes.',
      ro: 'De la Recolta Zorilor la Masa Ta în 20 de Minute.',
    },
    lead: {
      en: 'Get food fast — never fast food. Every ticket triggers live fire, zero seed oils, and direct electric thermal dispatch across greater Timișoara.',
      ro: 'Primești mâncarea rapid — niciodată fast-food. Fiecare comandă pornește focul viu, zero uleiuri rafinate și livrare electrică termo-ceramică în zona Timișoara.',
    },
    passCaptionLeft: {
      en: 'TIMIȘOARA FLAGSHIP PASS · LIVE SERVICE',
      ro: 'BUCĂTĂRIA TIMIȘOARA · SERVICIU LA COMANDĂ',
    },
    passCaptionRight: {
      en: '68°C THERMAL DISPATCH',
      ro: 'LIVRARE TERMO-CERAMICĂ 68°C',
    },
    commitments: [
      {
        label: { en: 'Seed Oils', ro: 'Uleiuri Rafinate' },
        value: { en: '0% — Olive & Avocado Only', ro: '0% — Doar Măsline & Avocado' },
      },
      {
        label: { en: 'Refined Sugar', ro: 'Zahăr Rafinat' },
        value: { en: '0g Added Across All Plates', ro: '0g Adăugat în Toate Farfuriile' },
      },
      {
        label: { en: 'Antibiotics & Hormones', ro: 'Antibiotice & Hormoni' },
        value: { en: 'Pasture-Raised & Wild-Caught', ro: 'Pășune Liberă & Captură Sălbatică' },
      },
      {
        label: { en: 'Packaging', ro: 'Ambalaj' },
        value: { en: 'Compostable Thermal Stoneware-Lined', ro: 'Termoizolant Compostabil' },
      },
    ],
  },
  zones: {
    heading: {
      en: 'Five Active Zones. One Hot Standard.',
      ro: 'Cinci Zone Active. Un Singur Standard Fierbinte.',
    },
    lead: {
      en: 'Select your delivery zone below — your active choice syncs automatically with your meal bag and arrival estimate.',
      ro: 'Alege zona ta de livrare — selecția se sincronizează instant cu coșul tău și timpul estimat de sosire.',
    },
    avgEtaLabel: { en: 'Avg Arrival', ro: 'Timp Mediu' },
    hoursLabel: { en: 'Service Hours', ro: 'Program' },
    neighborhoodsLabel: { en: 'Covered Areas', ro: 'Zone Acoperite' },
    farmsLabel: { en: 'Local Farm Partners', ro: 'Ferme Partenere' },
    activeZoneBadge: { en: 'Selected for Delivery', ro: 'Selectat pentru Livrare' },
    selectZoneBtn: { en: 'Deliver Here', ro: 'Livrează Aici' },
  },
  plans: {
    heading: {
      en: 'Start Eating Restoratively Today.',
      ro: 'Începe Ritualul de Hrană Curată Azi.',
    },
    lead: {
      en: 'Transparent pricing with pause-any-day control. Switch between monthly plans and weekly flexibility.',
      ro: 'Prețuri transparente cu libertate de pauză în orice zi. Alege între abonament lunar sau flexibilitate săptămânală.',
    },
    cadenceAria: { en: 'Billing cadence', ro: 'Frecvență abonament' },
    monthlyToggle: { en: 'Monthly Plans', ro: 'Abonament Lunar' },
    weeklyToggle: { en: 'Weekly Flexible', ro: 'Flexibil Săptămânal' },
    perMonth: { en: '/ month', ro: '/ lună' },
    perWeek: { en: '/ week', ro: '/ săptămână' },
    perMealSingle: { en: '/ meal', ro: '/ masă' },
    perMealBreakdown: { en: 'per chef meal', ro: 'per masă gătită' },
    mostChosen: { en: 'Signature Choice', ro: 'Alegerea Signature' },
    choosePlan: { en: 'Select This Plan', ro: 'Alege Acest Plan' },
    selectedPlan: { en: 'Plan Selected in Bag', ro: 'Plan Selectat în Coș' },
  },
  notes: {
    heading: {
      en: 'Notes From Tables Across Timișoara.',
      ro: 'Gânduri de la Mesele din Timișoara.',
    },
    illustrativeNotice: {
      en: 'Illustrative brand showcase notes — live customer reviews will appear once public orders open.',
      ro: 'Note ilustrative de prezentare — recenziile verificate ale clienților vor apărea odată cu lansarea publică.',
    },
    favoriteLabel: { en: 'Go-to plate', ro: 'Preparat favorit' },
  },
  concierge: {
    heading: {
      en: 'Speak Directly With Our Timișoara Kitchen.',
      ro: 'Vorbește Direct cu Bucătăria din Timișoara.',
    },
    lead: {
      en: 'Corporate team lunches in ISHO or Iulius Town, dietary consultations, allergy questions, or private tasting requests — our kitchen lead replies the same day.',
      ro: 'Prânzuri corporate în ISHO sau Iulius Town, întrebări despre alergeni, consultanță nutrițională sau degustări private — șeful de bucătărie răspunde în aceeași zi.',
    },
    nameLabel: { en: 'Full name', ro: 'Nume complet' },
    namePlaceholder: { en: 'e.g. Elena Ionescu', ro: 'ex. Elena Ionescu' },
    emailLabel: { en: 'Email address', ro: 'Adresă de email' },
    emailPlaceholder: { en: 'elena@company.ro', ro: 'elena@companie.ro' },
    zoneLabel: { en: 'Delivery zone', ro: 'Zonă de livrare' },
    topicLabel: { en: 'How can we help?', ro: 'Cu ce te putem ajuta?' },
    topics: {
      subscription: { en: 'Personal meal subscription', ro: 'Abonament personal de mese' },
      corporate: { en: 'Office & team catering', ro: 'Prânzuri corporate & echipe' },
      dietary: { en: 'Allergens & custom macros', ro: 'Alergeni & obiective nutriționale' },
      partnership: { en: 'Local Banat farm partnership', ro: 'Parteneriat fermă locală Banat' },
    },
    messageLabel: { en: 'Your message', ro: 'Mesajul tău' },
    messagePlaceholder: {
      en: 'Tell us your preferred delivery window, dietary focus, or team size...',
      ro: 'Spune-ne intervalul dorit, preferințele alimentare sau numărul de persoane...',
    },
    newsletterLabel: {
      en: 'Send me the Sunday seasonal harvest menu preview (no spam)',
      ro: 'Trimite-mi duminica meniul nou de sezon (fără spam)',
    },
    submitBtn: { en: 'Send to Kitchen Concierge', ro: 'Trimite către Bucătărie' },
    errorSummaryTitle: {
      en: 'Please fix the following before sending:',
      ro: 'Te rugăm să corectezi următoarele câmpuri:',
    },
    errors: {
      name: {
        en: 'Enter your name (at least 2 characters).',
        ro: 'Introdu numele tău complet (minim 2 caractere).',
      },
      email: {
        en: 'Enter a valid email address so our kitchen can reply.',
        ro: 'Introdu o adresă de email validă ca să îți putem răspunde.',
      },
      message: {
        en: 'Add a short note (at least 10 characters).',
        ro: 'Adaugă un scurt mesaj (minim 10 caractere).',
      },
    },
    successTitle: {
      en: 'Inquiry Received (Interactive Preview)',
      ro: 'Mesaj Înregistrat (Previzualizare Interactivă)',
    },
    successBody: {
      en: 'Your message for our Timișoara kitchen concierge was validated and queued in this interactive storefront preview. No external email was sent.',
      ro: 'Mesajul tău pentru bucătăria din Timișoara a fost validat în această previzualizare interactivă. Nu a fost transmis niciun email extern.',
    },
    sendAnother: { en: 'Send another inquiry', ro: 'Trimite un alt mesaj' },
  },
  drawer: {
    title: { en: 'Your Kitchen Bag', ro: 'Coșul Tău de Comandă' },
    deliveringTo: { en: 'Delivering hot to', ro: 'Livrare fierbinte în' },
    emptyTitle: { en: 'Your bag is waiting for today’s harvest.', ro: 'Coșul tău așteaptă recolta de azi.' },
    emptyBody: {
      en: 'Add chef-crafted plates, house sauces, botanical drinks or select a daily nourishment plan.',
      ro: 'Adaugă preparate de sezon, sosuri ale casei, elixiruri botanice sau alege un abonament zilnic.',
    },
    browseMenu: { en: 'Explore Menu', ro: 'Explorează Meniul' },
    selectedPlanLabel: { en: 'Active Plan Selection', ro: 'Abonament Selectat' },
    removePlan: { en: 'Remove plan', ro: 'Elimină planul' },
    subtotal: { en: 'Order subtotal', ro: 'Subtotal comandă' },
    delivery: { en: 'Thermal delivery', ro: 'Livrare termo-ceramică' },
    free: { en: 'Free', ro: 'Gratuit' },
    freeThresholdHint: {
      en: 'Add {amount} more for complimentary thermal delivery.',
      ro: 'Mai adaugă {amount} pentru livrare termo-ceramică gratuită.',
    },
    freeUnlocked: {
      en: 'Complimentary thermal stoneware delivery unlocked.',
      ro: 'Ai deblocat livrarea termo-ceramică gratuită.',
    },
    total: { en: 'Total', ro: 'Total' },
    checkoutBtn: { en: 'Place Preview Order', ro: 'Trimite Comanda (Preview)' },
    previewDisclaimer: {
      en: 'Interactive storefront preview — no payment card is charged.',
      ro: 'Previzualizare interactivă — nu se percepe nicio plată reală.',
    },
    confirmedTitle: { en: 'Ticket Printed on the Pass', ro: 'Comandă Trimisă în Bucătărie' },
    confirmedBody: {
      en: 'Your preview order is scheduled for thermal dispatch. In a live deployment, our chefs begin plating immediately.',
      ro: 'Comanda ta de previzualizare a fost înregistrată pentru livrare termo-ceramică. Într-un mediu live, chefii încep prepararea imediat.',
    },
    removeOneAria: { en: 'Remove one serving of', ro: 'Elimină o porție de' },
    addOneAria: { en: 'Add one serving of', ro: 'Adaugă o porție de' },
    newOrder: { en: 'Continue Browsing', ro: 'Continuă Navigarea' },
    completeTable: { en: 'Complete Your Table', ro: 'Completează Masa' },
    nutritionSummary: { en: 'Live Bag Nutrition', ro: 'Balanță Nutrițională Coș' },
    flightPrivilege: { en: 'Tasting Flight Harmony (-10%)', ro: 'Armonie Degustare (-10%)' },
  },
  modal: {
    close: { en: 'Close dish details', ro: 'Închide detaliile preparatului' },
    decreaseQtyAria: { en: 'Decrease quantity', ro: 'Scade cantitatea' },
    increaseQtyAria: { en: 'Increase quantity', ro: 'Crește cantitatea' },
    macrosTitle: { en: 'Nutritional Ledger (Per Serving)', ro: 'Fișă Nutrițională (Per Porție)' },
    protein: { en: 'Protein', ro: 'Proteine' },
    carbs: { en: 'Carbs', ro: 'Carbohidrați' },
    fat: { en: 'Healthy Fats', ro: 'Grăsimi Bune' },
    fiber: { en: 'Fiber', ro: 'Fibre' },
    ingredientsTitle: { en: 'Whole Organic Ingredients', ro: 'Ingrediente Organice Integrale' },
    provenanceTitle: { en: 'Farm Provenance', ro: 'Proveniență Fermă' },
    allergensTitle: { en: 'Allergens', ro: 'Alergeni' },
    chefNoteTitle: { en: 'Chef Pass Note', ro: 'Nota Chefului' },
    tastingNotesTitle: { en: 'Tasting Profile', ro: 'Profil Aromatic' },
    pairingsTitle: { en: 'Chef Recommends Pairing With', ro: 'Recomandarea Chefului de Pairing' },
    addToBag: { en: 'Add to Kitchen Bag', ro: 'Adaugă în Coș' },
  },
  footer: {
    manifesto: {
      en: 'Culinary-grade organic nourishment plated to order in Timișoara and delivered hot in 20 minutes across Giroc, Dumbrăvița, Moșnița, and Ghiroda.',
      ro: 'Hrană organică de nivel gastronomic, gătită la comandă în Timișoara și livrată fierbinte în 20 de minute în Giroc, Dumbrăvița, Moșnița și Ghiroda.',
    },
    navHeading: { en: 'Explore', ro: 'Explorează' },
    zonesHeading: { en: 'Active Zones', ro: 'Zone Active' },
    kitchenHeading: { en: 'Timișoara Pass', ro: 'Bucătăria Timișoara' },
    address: {
      en: 'Cetate District, Timișoara (Illustrative Hub)',
      ro: 'Zona Cetate, Timișoara (Bucătărie ilustrativă)',
    },
    hours: { en: 'Daily · 08:00 – 22:00', ro: 'Zilnic · 08:00 – 22:00' },
    copyright: {
      en: '© 2026 food-heals · Reimagined & engineered by Petcu Iulian.',
      ro: '© 2026 food-heals · Reconstruit complet de Petcu Iulian.',
    },
  },
};

export function formatPrice(eur: number, ron: number, lang: Lang): string {
  if (lang === 'ro') {
    return `${Math.round(ron).toLocaleString('ro-RO')} lei`;
  }
  return `€${eur.toFixed(2)}`;
}
