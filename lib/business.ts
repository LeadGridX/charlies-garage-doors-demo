/**
 * Charlie's Garage Doors — real business details.
 * Sources: logo banner, charliesgaragedoors.com (home, contact, residential, commercial,
 * opener-repair pages) and the business's Google listing (rating, reviews, hours).
 */
export const BIZ = {
  name: "Charlie's Garage Doors",
  slogan: "Don't be sorry, call Charlie!",
  phones: [
    { label: "(850) 375-0794", tel: "tel:+18503750794" },
    { label: "(251) 923-8375", tel: "tel:+12519238375" },
  ],
  website: "www.CharliesGarageDoors.com",
  websiteUrl: "https://charliesgaragedoors.com",
  quoteBadge: "Free, no-obligation upfront quote",
  quoteHeadline: "Contact us for your free quote.",
  quoteText:
    "Please feel free to call us at (850) 375-0794 personally with any questions and we will be more than happy to provide you with a no obligation, upfront quote.",
  address: "8182 Sedgfield Dr, Pensacola, FL 32507",
  hours: "Open 24 hours, 7 days a week",
  googleRating: { stars: "4.5", count: 58 },
  areas: {
    florida:
      "Escambia, Santa Rosa & Walton Counties: Pensacola, Milton, Pace, Gulf Breeze, Navarre, Fort Walton Beach, Niceville, Mary Esther, Miramar Beach, Destin, Valparaiso, Shalimar",
    alabama: "Baldwin County: Lillian, Elberta, Spanish Fort, Magnolia Springs, Loxley, Fairhope, Foley",
  },
} as const;

export const CALL = BIZ.phones[0];
