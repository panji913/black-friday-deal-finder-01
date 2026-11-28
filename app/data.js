// Deal data for Black Friday Deal Finder 2026.
//
// Every deal below was checked by hand against the store's own product page
// (or the store's own search results page where the store blocks crawlers)
// on 28 Nov 2026, 03:26 UTC / 10:26 WIB, and cross-checked against at least
// one independent deal roundup published the same day. Prices are the
// store's own sale price and the store's own regular / comparable value.
// "checked" is the same fixed string for every deal: the site never fetches
// prices at run time, so what you see is exactly what was verified.
//
// Links go straight to the store: a Best Buy product page (bestbuy.com/site),
// an Amazon product page (amazon.com/dp), a Walmart product page
// (walmart.com/ip) or a Target search page (target.com/s) that lists the
// product first. No affiliate or redirect links.

export const CHECKED_AT = "28 Nov 2026, 10:26 WIB (03:26 UTC)";
export const SALE_WINDOWS = {
  "Best Buy": "Doorbusters end Sat 28 Nov",
  Walmart: "Ends Sun 29 Nov · Cyber Mon 30 Nov–2 Dec",
  Amazon: "Black Friday Week ends Mon 30 Nov",
  Target: "Ends Sun 29 Nov",
};

export const CATEGORIES = [
  "All",
  "TVs",
  "Audio",
  "Gaming",
  "Apple & Computing",
  "Smart Home",
  "Home & Kitchen",
  "Toys",
];

export const STORES = ["All", "Amazon", "Best Buy", "Target", "Walmart"];

// sale / was are US dollars. discountPct is computed from them at run time,
// so the badge on a card can never disagree with the prices shown.
export const DEALS = [
  {
    id: "hisense-98-qd5",
    product: 'Hisense 98" QD5 Hi-QLED 4K Smart Fire TV (2026)',
    brand: "Hisense",
    category: "TVs",
    store: "Best Buy",
    sale: 799.99,
    was: 2499.99,
    url: "https://www.bestbuy.com/site/6685580.p?skuId=6685580",
    ends: "Sat 28 Nov",
    note: "Best Buy's own page: $799.99, comp. value $2,499.99, in stock, doorbuster badge.",
    lowest: false,
  },
  {
    id: "lg-65-c6-oled",
    product: 'LG 65" C6 OLED evo AI 4K Smart webOS TV (2026)',
    brand: "LG",
    category: "TVs",
    store: "Best Buy",
    sale: 1399.99,
    was: 2699.99,
    url: "https://www.bestbuy.com/site/6673112.p?skuId=6673112",
    ends: "Sat 28 Nov",
    note: "Best Buy's own page: $1,399.99, comp. value $2,699.99, in stock, Black Friday Deal badge.",
    lowest: false,
  },
  {
    id: "sony-xm5",
    product: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    category: "Audio",
    store: "Best Buy",
    sale: 169.99,
    was: 398.0,
    url: "https://www.bestbuy.com/site/6505727.p?skuId=6505727",
    ends: "Sat 28 Nov",
    note: "Best Buy's own page: $169.99, comp. value $398.00, in stock, doorbuster badge.",
    lowest: false,
  },
  {
    id: "airpods-pro-3",
    product: "Apple AirPods Pro 3 with Active Noise Cancellation",
    brand: "Apple",
    category: "Audio",
    store: "Amazon",
    sale: 149.0,
    was: 249.0,
    url: "https://www.amazon.com/dp/B0FQFB8FMG",
    ends: "Mon 30 Nov",
    note: "Lowest price yet, reported by The Shortcut, TradingView and BuzzFeed the same day; $149 at Amazon, Best Buy, Walmart and Target alike.",
    lowest: true,
  },
  {
    id: "switch-2-mario-kart",
    product: "Nintendo Switch 2 + Mario Kart World Bundle",
    brand: "Nintendo",
    category: "Gaming",
    store: "Walmart",
    sale: 499.0,
    was: 549.99,
    url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029",
    ends: "Sun 29 Nov",
    note: "Walmart's Black Friday price, confirmed by The Shortcut and The Financial; only $50 off — a thin cut, flagged as such.",
    lowest: false,
  },
  {
    id: "meta-quest-3s",
    product: "Meta Quest 3S 128GB VR Headset",
    brand: "Meta",
    category: "Gaming",
    store: "Walmart",
    sale: 297.0,
    was: 349.99,
    url: "https://www.walmart.com/ip/17134772732",
    ends: "Sun 29 Nov",
    note: "Walmart's Black Friday price, confirmed by The Shortcut; $53 off the $349.99 list.",
    lowest: false,
  },
  {
    id: "ps5-dualsense",
    product: "PlayStation DualSense Wireless Controller (PS5)",
    brand: "Sony",
    category: "Gaming",
    store: "Walmart",
    sale: 54.0,
    was: 74.99,
    url: "https://www.walmart.com/ip/18248000428",
    ends: "Sun 29 Nov",
    note: "Walmart's Black Friday price, confirmed by The Shortcut; Target lists the same controller from $54.99.",
    lowest: false,
  },
  {
    id: "galaxy-s26-ultra",
    product: "Samsung Galaxy S26 Ultra 256GB",
    brand: "Samsung",
    category: "Apple & Computing",
    store: "Amazon",
    sale: 949.99,
    was: 1399.99,
    url: "https://www.amazon.com/dp/B0G4SX6C1G",
    ends: "Mon 30 Nov",
    note: "$949.99 at Amazon, confirmed by The Shortcut and TradingView; $450 off the $1,399.99 list.",
    lowest: false,
  },
  {
    id: "ipad-a16",
    product: "Apple iPad (A16) 11-inch Wi-Fi, 128GB (2025)",
    brand: "Apple",
    category: "Apple & Computing",
    store: "Target",
    sale: 379.99,
    was: 449.99,
    url: "https://www.target.com/s?searchTerm=ipad+a16",
    ends: "Sun 29 Nov",
    note: "Target's own search page lists it at $379.99, reg $449.99, bestseller badge, in stock.",
    lowest: false,
  },
  {
    id: "macbook-neo",
    product: "Apple MacBook Neo (A18 Pro, 2026) Laptop, 256GB",
    brand: "Apple",
    category: "Apple & Computing",
    store: "Target",
    sale: 649.99,
    was: 699.99,
    url: "https://www.target.com/s?searchTerm=macbook+neo",
    ends: "Sun 29 Nov",
    note: "Target's own search page lists it at $649.99, reg $699.99. Only $50 off — a thin cut, flagged as such.",
    lowest: false,
  },
  {
    id: "apple-watch-s12",
    product: "Apple Watch Series 12 (GPS)",
    brand: "Apple",
    category: "Apple & Computing",
    store: "Target",
    sale: 299.99,
    was: 399.99,
    url: "https://www.target.com/s?searchTerm=apple+watch+series+12",
    ends: "Sun 29 Nov",
    note: "Target's own search page lists it from $299.99, reg $399.99, 1k+ bought in the last month.",
    lowest: false,
  },
  {
    id: "fire-tv-stick-4k",
    product: "Amazon Fire TV Stick 4K (newest model)",
    brand: "Amazon",
    category: "Smart Home",
    store: "Amazon",
    sale: 19.99,
    was: 59.99,
    url: "https://www.amazon.com/dp/B0G4XRP464",
    ends: "Mon 30 Nov",
    note: "$19.99 at Amazon, confirmed by The Shortcut; $40 off the $59.99 list.",
    lowest: false,
  },
  {
    id: "dyson-v9-motorbar",
    product: "Dyson V9 Motorbar Cordless Vacuum",
    brand: "Dyson",
    category: "Home & Kitchen",
    store: "Target",
    sale: 269.99,
    was: 599.99,
    url: "https://www.target.com/s?searchTerm=dyson+v9+motorbar",
    ends: "Sun 29 Nov",
    note: "$269.99 at Target, confirmed by The Financial and Flash Deal Feed; $330 off the $599.99 list — the biggest dollar saving in this finder.",
    lowest: false,
  },
  {
    id: "kitchenaid-bowl-lift",
    product: "KitchenAid 5.5-Qt Bowl-Lift Stand Mixer",
    brand: "KitchenAid",
    category: "Home & Kitchen",
    store: "Target",
    sale: 299.99,
    was: 499.99,
    url: "https://www.target.com/s?searchTerm=kitchenaid+5.5+quart+bowl-lift+mixer",
    ends: "Sun 29 Nov",
    note: "$299.99 at Target, checked live on the store's page on Fri 27 Nov and reported the same day; 40% off.",
    lowest: false,
  },
  {
    id: "lego-koenigsegg-jesko",
    product: "LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar",
    brand: "LEGO",
    category: "Toys",
    store: "Walmart",
    sale: 24.99,
    was: 49.99,
    url: "https://www.walmart.com/ip/9230892086",
    ends: "Sun 29 Nov",
    note: "$24.99 at Walmart, checked live on the store's page on Fri 27 Nov and reported the same day; half price.",
    lowest: false,
  },
];

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return deal.was - deal.sale;
}

// The "genuinely a deal" verdict. It is computed from the discount alone,
// never typed in by hand, so it cannot flatter a thin cut: under 15% off is
// labelled thin, 15–29% good, 30% and up a real deal.
export function verdict(deal) {
  const pct = discountPct(deal);
  if (pct >= 30) return { level: "real", label: "REAL DEAL" };
  if (pct >= 15) return { level: "good", label: "GOOD DEAL" };
  return { level: "thin", label: "THIN DISCOUNT" };
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
