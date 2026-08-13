/**
 * Every word and every fact on the site lives here. Nothing may be invented.
 * Each claim notes its source inline:
 *   [vymaps]   vymaps.com listing (mirrors the business's own old Facebook
 *              page, ID 1178721152153242), fetched via search 13 Aug 2026
 *   [lmcv]     localmobilecarvaleting.co.uk listing, fetched 13 Aug 2026
 *   [cylex]    newport-newport.cylex-uk.co.uk AI review summary, 13 Aug 2026
 *   [yell]     yell.com/biz/c-j-valeting-services-newport-8476683 review,
 *              quoted via search 13 Aug 2026
 *   [facebook] facebook.com/p/CJ-Valeting-Services-100063748534405
 *   [photo]    visible in the business's own Facebook photos (on file)
 *
 * Site name note: [vymaps] says "Arc car wash, 227 Cardiff road";
 * [lmcv] says "IMO Car Wash, 227 Cardiff Rd" (IMO rebranded to Arc).
 * The Taycan photos show Arc's Ceramic XTR and Quick Pay signage [photo],
 * so Arc is used. Recorded in the README.
 */

export const identity = {
  name: "CJ Valeting Services", // [facebook][vymaps]
  ownerFirstName: "Craig", // named in customer reviews [cylex][yell]
} as const;

export const contact = {
  phoneDisplay: "07555 721585", // [vymaps][lmcv]
  phoneHref: "tel:07555721585",
  email: "cjvaletingservices@gmail.com", // [vymaps]
  emailHref: "mailto:cjvaletingservices@gmail.com",
  addressLine: "Arc car wash, 227 Cardiff Road, Newport NP20 3AG", // [vymaps][lmcv]
  addressParts: {
    street: "227 Cardiff Road", // [vymaps][lmcv]
    town: "Newport",
    postcode: "NP20 3AG",
    region: "Wales",
    country: "GB",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=CJ%20Valeting%20Services%2C%20227%20Cardiff%20Road%2C%20Newport%20NP20%203AG",
  mapsLabel: "Open in Google Maps",
  instagramHandle: "@cjvaletingservices", // [search result, instagram.com/cjvaletingservices]
  instagramUrl: "https://www.instagram.com/cjvaletingservices/",
  instagramLabel: "More of the work on Instagram:",
  facebookUrl:
    "https://www.facebook.com/p/CJ-Valeting-Services-100063748534405/", // [facebook]
  facebookLabel: "CJ Valeting Services on Facebook",
} as const;

export const hours = {
  heading: "Opening hours",
  // [lmcv] Mon to Sat rows; corroborated by [cylex] "08:30 AM to 05:00 PM".
  // Sunday data in the source listing is garbled, so Sunday is omitted.
  rows: [
    { days: "Monday to Friday", times: "8:30am to 5pm" },
    { days: "Saturday", times: "8:30am to 2pm" },
  ],
} as const;

export const ratings = {
  score: "4.9", // [lmcv] "4.9 From 88 Reviews"
  detail: "88 customer reviews",
} as const;

export const hero = {
  nameLines: ["CJ Valeting", "Services"] as string[],
  classValue: "Valeting · Detailing · Paint correction", // [vymaps] the three named trades
  subLine: "Arc car wash · 227 Cardiff Road · Newport", // [vymaps][lmcv]
  tagline:
    "A local valeting company covering every aspect of automotive valeting, detailing and paint correction.", // condensed from the business's own description [vymaps]
  callCta: "Call 07555 721585",
  secondaryCta: "See the work",
} as const;

export const services = {
  heading: "Services",
  intro: "From an express valet to full paint correction. Ring Craig for a quote on your car.", // service span [vymaps], owner name [cylex][yell]
  // Every item below is named in [vymaps], except ceramic coating, which
  // customers describe Craig applying in reviews [lmcv][cylex].
  groups: [
    {
      title: "Valets & washes",
      items: ["Express valets", "Full valets", "Exterior washes"],
    },
    {
      title: "Paintwork",
      items: [
        "Paint correction",
        "Machine polishing",
        "Hand polishing",
        "Ceramic coating",
      ],
    },
    {
      title: "Interior & extras",
      items: [
        "Seat shampooing",
        "Bacterial treatment",
        "Tar and adhesive removal",
      ],
    },
  ],
} as const;

export const work = {
  heading: "Recent work",
  // Captions describe only what is visible in the business's own photos [photo].
  // Dates are the Facebook post dates (year current at time of capture).
  photos: [
    {
      src: "/work/taycan-front.jpg",
      width: 1980,
      height: 1534,
      alt: "Deep red Porsche Taycan, freshly detailed, on the Arc car wash forecourt",
      caption:
        "Porsche Taycan in deep red, photographed on the Cardiff Road forecourt.",
      date: "Apr 2026",
    },
    {
      src: "/work/mclaren-570s.jpg",
      width: 1612,
      height: 1662,
      alt: "Black McLaren 570S with both doors raised outside the wash bay",
      caption: "McLaren 570S, doors up, black paint brought to a deep gloss.",
      date: "Jan 2026",
    },
    {
      src: "/work/taycan-bonnet.jpg",
      width: 2190,
      height: 1534,
      alt: "Bonnet of the deep red Porsche Taycan showing a mirror gloss finish",
      caption: "The same Taycan up close: mirror finish across the bonnet.",
      date: "Apr 2026",
    },
  ],
} as const;

export const about = {
  heading: "About CJ Valeting",
  paragraphs: [
    // Verbatim, the business's own description [vymaps]
    "We are a local valeting company based in Newport, we cover every aspect of automotive valeting, detailing and paint correction.",
    // Assembled strictly from sourced facts: owner [cylex][yell], site [vymaps][lmcv], services [vymaps]
    "The business is run by Craig from the Arc car wash on Cardiff Road, and takes on everything from express valets and full valets to machine polishing, tar and adhesive removal, seat shampooing and bacterial treatment.",
    "The doors are open Monday to Saturday from 8:30am.", // [lmcv][cylex]
  ],
  footnote: "As the business describes itself in its own public listings.",
} as const;

export const reviews = {
  heading: "What customers say",
  note: "Verbatim from public customer reviews.",
  entries: [
    {
      quote:
        "Meticulous preparation and great attention to detail by someone who obviously knows exactly what he is doing and takes pride in what he does.", // [yell] verbatim
      source: "Customer review · Yell",
    },
    {
      quote:
        "Craig kept me updated throughout the time the car was with him, which goes above and beyond good customer service.", // [yell] verbatim
      source: "Customer review · Yell",
    },
  ],
} as const;

export const booking = {
  heading: "Book your car in",
  lead: "One call sorts it. Tell Craig what you drive and what it needs.", // owner name [cylex][yell]
  addressLabel: "The site",
  hoursLabel: "Opening hours",
  onlineLabel: "Find us online",
  smallprint: [
    "CJ Valeting Services, Arc car wash, 227 Cardiff Road, Newport NP20 3AG.",
  ],
} as const;

export const meta = {
  title: "CJ Valeting Services · Newport",
  description:
    "Valeting, detailing and paint correction in Newport. Express valets to full valets, machine polishing and ceramic coating at the Arc car wash, 227 Cardiff Road. Call 07555 721585.",
} as const;

/**
 * Facts the owner has never published anywhere we could verify.
 * Omitted from the rendered page and tracked in the README.
 */
export const pending = [
  "The year the business was established",
  "Prices for any service",
  "Sunday opening (the one directory row is garbled)",
  "A logo asset",
  "A confirmed domain name",
] as const;
