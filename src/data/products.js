export const PRODUCTS = [
  {
    id: "wm-apron",
    art: "apron",
    name: "Worshipful Master Apron",
    cat: "Aprons",
    price: 245,
    blurb: "Hand-embroidered lambskin apron with gold bullion levels and rosettes.",
    detail:
      "Crafted on genuine lambskin with hand-stitched gold bullion. Sky-blue moiré edging, three silver levels, and embroidered rosettes. Supplied with a matching apron case.",
    badge: "Flagship",
  },
  {
    id: "pm-jewel",
    art: "jewel",
    name: "Past Master Jewel",
    cat: "Jewels",
    price: 132,
    blurb: "Gold-plated Past Master jewel on collarette, struck to order.",
    detail:
      "Die-struck and gold-plated, featuring the compasses, quadrant and sun. Engraving on the reverse included. Hangs from a regulation collarette.",
    badge: null,
  },
  {
    id: "officer-collar",
    art: "collar",
    name: "Officer's Collar",
    cat: "Collars",
    price: 98,
    blurb: "Watered-silk collar with embroidered office emblem.",
    detail:
      "Sky-blue watered silk with metallic edging and the embroidered emblem of office. Adjustable fit. Choose your office at checkout.",
    badge: null,
  },
  {
    id: "lodge-gavel",
    art: "gavel",
    name: "Lodge Gavel & Block",
    cat: "Equipment",
    price: 64,
    blurb: "Turned hardwood gavel with brass band and sounding block.",
    detail:
      "Solid walnut, hand-turned, with an engraved brass band. Matching sounding block included. Ideal as a presentation piece or working tool.",
    badge: null,
  },
  {
    id: "vsl-cushion",
    art: "cushion",
    name: "VSL Cushion",
    cat: "Equipment",
    price: 76,
    blurb: "Velvet cushion for the Volume of Sacred Law, bullion tassels.",
    detail:
      "Deep navy velvet with four hand-made gold bullion tassels and piped edging. Sized for a standard pedestal Bible.",
    badge: null,
  },
  {
    id: "custom-banner",
    art: "banner",
    name: "Custom Lodge Banner",
    cat: "Bespoke",
    price: 0,
    blurb: "Made to order — your lodge crest, hand-embroidered.",
    detail:
      "Fully bespoke. Send us your lodge number, crest and motto; our embroiderers produce a presentation banner with fringe and pole sleeve. Priced on consultation.",
    badge: "Made to order",
  },
];

export const CATS = ["All", "Aprons", "Jewels", "Collars", "Equipment", "Bespoke"];

export const money = (n) => (n === 0 ? "On request" : `£${n.toFixed(2)}`);
