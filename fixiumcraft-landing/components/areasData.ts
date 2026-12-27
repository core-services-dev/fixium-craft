// areasData.ts — neighborhood page data. `ready: false` keeps a page noindex and out of the sitemap
// (and out of the "Areas we serve" links on service pages) until it is reviewed. To publish a page,
// set `ready: true`. Only publish a page that has real, specific local detail: never copy one
// area's text to another.
export type AreaSection = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type Area = {
  slug: string; name: string; ready: boolean;
  service?: string;               // servicePillars slug this page is about, e.g. "furniture-assembly"
  metaTitle?: string; description?: string; h1?: string;
  intro?: string;                 // opening paragraph under the H1
  sections?: AreaSection[];       // body of the page, in order
  faqs?: { question: string; answer: string }[];
  guide?: { slug: string; label: string }; // one related guide linked from the closing CTA
  localFacts: string[];          // fallback bullets for pages without `sections`
  jobs: { title: string; photo?: string; alt?: string }[]; // real completed jobs in this neighborhood
};

export const AREAS: Area[] = [
  {
    slug: "squirrel-hill-furniture-assembly",
    name: "Squirrel Hill",
    ready: true,
    service: "furniture-assembly",
    metaTitle: "Furniture Assembly in Squirrel Hill, Pittsburgh | Fixium Craft",
    description:
      "IKEA and flat-pack furniture assembly in Squirrel Hill, Pittsburgh. Wardrobes, beds, desks and bookcases from $59. Price confirmed before we start.",
    h1: "Furniture Assembly in Squirrel Hill, Pittsburgh",
    intro:
      "Boxes stacked in the hallway, a new bed frame, a wardrobe you keep meaning to build? Fixium Craft assembles IKEA and other flat-pack furniture in Squirrel Hill homes and apartments, from $59, with the price agreed before we start.",
    sections: [
      {
        heading: "Furniture jobs in a neighborhood of houses and rentals",
        paragraphs: [
          "Squirrel Hill has a mix of houses and apartment buildings around the Forbes and Murray Avenue business district. Whether you are furnishing a family home room by room or setting up a rental, we can plan the visit around your delivery and the layout of your rooms.",
          "What that means for the job:",
        ],
        bullets: [
          "Older houses: measure first. If you are buying a tall wardrobe or a large bed frame for an older home, measure the doorways, stairs and the ceiling height of the room before the boxes arrive. Check the manual for the exact PAX frame and assembly method; ceiling clearance and any anchoring requirements vary with the product.",
          "Apartments and shared buildings: tell us about access. If your building has a buzzer, an entry code, or a limited loading area, mention it when you book. We will plan the visit around it.",
          "Moving season: many renters in the neighborhood move at the same times of year. If you have a hard date, book ahead.",
        ],
      },
      {
        heading: "Where we work",
        paragraphs: [
          "We serve Squirrel Hill North and South, including homes near Forbes and Murray. For a multi-room job, send a list sorted by room and tell us whether deliveries are already upstairs. This helps us quote the assembly rather than discovering extra carrying or clearance needs on arrival.",
        ],
      },
      {
        heading: "What we assemble",
        bullets: [
          "IKEA PAX wardrobes, including doors, drawers and rails",
          "Beds, bed frames and storage beds",
          "Dressers, nightstands and chests of drawers",
          "Desks, office chairs and home-office setups",
          "Bookcases, shelving units and TV stands",
          "Dining tables, chairs and kitchen carts",
        ],
        paragraphs: ["We bring our own tools and build in the room where the furniture will live."],
      },
      {
        heading: "What is included",
        bullets: [
          "Unpacking, checking parts against the manual, and building each piece square and level",
          "Moving the finished piece into place in the room you choose",
          "Checking wall type and anchoring requirements for tall furniture; confirm any building or landlord restrictions before the visit",
          "A final check that doors and drawers open and close smoothly",
          "A tidy workspace when we finish",
        ],
        paragraphs: [
          "Furniture assembly starts from $59. Larger jobs and several pieces at once are quoted up front. Send a photo or the product name through the quote form and we will give you a price before we begin.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you build furniture that did not come from IKEA?",
        answer:
          "Yes. We build flat-pack furniture from most retailers and online stores. Send the product name or manual with your quote request.",
      },
      {
        question: "Can you come the same day?",
        answer:
          "Same-day and next-day appointments are offered subject to availability. Our hours are 7 AM to 11 PM, by appointment.",
      },
      {
        question: "I live in an apartment with limited parking. Is that a problem?",
        answer:
          "Not usually. Tell us about parking and building access when you book and we will plan around it.",
      },
      {
        question: "Will you secure my dresser or bookcase to the wall?",
        answer:
          "We can. Tall furniture should be fastened to a stud or with the right anchors for your wall. Our guide to anchoring a dresser or bookcase explains how it works.",
      },
    ],
    guide: { slug: "how-to-anchor-a-dresser-or-bookcase-to-a-wall", label: "How to anchor a dresser or bookcase to a wall" },
    localFacts: [],
    jobs: [],
  },
  {
    slug: "shadyside-furniture-assembly",
    name: "Shadyside",
    ready: true,
    service: "furniture-assembly",
    metaTitle: "Furniture Assembly in Shadyside, Pittsburgh | Fixium Craft",
    description:
      "IKEA and flat-pack furniture assembly in Shadyside, Pittsburgh. Beds, PAX wardrobes, desks and bookcases from $59. Flat-rate quote before we start.",
    h1: "Furniture Assembly in Shadyside, Pittsburgh",
    intro:
      "Moving into a Shadyside apartment, or finally unboxing the wardrobe that has been in the hallway for a week? Fixium Craft builds IKEA and other flat-pack furniture for Shadyside homes and offices, from $59, with the price agreed before we start.",
    sections: [
      {
        heading: "Built for how Shadyside homes are laid out",
        paragraphs: [
          "Shadyside is a mix of Victorian mansions and modern apartments and condominiums. That mix means the furniture jobs here vary a lot: a single bed in a one-bedroom unit, a full PAX wardrobe, a home-office desk in a spare room, or several rooms at once after a move.",
          "Two practical points come up in this neighborhood. In Shadyside, plan deliveries and parking in advance, especially if your building uses a shared entrance or residential permit parking. When you book, tell us where we can park, whether there is a building entrance code or buzzer, and whether you have an elevator or stairs to carry boxes up. If your street uses residential permit parking, mention that too so we can plan the visit.",
        ],
      },
      {
        heading: "What we assemble",
        bullets: [
          "IKEA PAX wardrobes, including doors, interior drawers and rails",
          "Beds, bed frames and storage beds",
          "Dressers, nightstands and chests of drawers",
          "Desks, office chairs and home-office setups",
          "Bookcases, shelving units and TV stands",
          "Dining tables, chairs and kitchen carts",
          "Furniture for small offices and studios",
        ],
        paragraphs: ["We bring our own tools and build the piece in the room where it will live."],
      },
      {
        heading: "What is included",
        bullets: [
          "Unpacking, checking the parts against the manual, and building the piece square and level",
          "Moving the finished piece into place in the room you choose",
          "Assessing the wall type and required anti-tip attachments for dressers and bookcases; confirm any building or landlord restrictions before the visit",
          "A final check that doors and drawers open and close smoothly",
          "A tidy workspace when we finish",
        ],
        paragraphs: [
          "Furniture assembly starts from $59, and larger or multi-piece jobs are quoted up front. Send us a photo or the product name through the quote form and we will give you a flat-rate price before we begin.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you assemble furniture I bought somewhere other than IKEA?",
        answer:
          "Yes. We build flat-pack furniture from most retailers and online stores. If you have the manual or the product name, send it with your quote request.",
      },
      {
        question: "Can you come the same day?",
        answer:
          "Same-day and next-day appointments are offered subject to availability. Our hours are 7 AM to 11 PM. Book ahead if you have a deadline, such as a move-in date.",
      },
      {
        question: "What should I have ready before you arrive?",
        answer:
          "The boxes opened or accessible, the manuals if you still have them, and a clear spot in the room. If the building has a code, a buzzer, or limited parking, tell us when you book.",
      },
      {
        question: "Will you anchor my dresser or bookcase to the wall?",
        answer:
          "We can. Tall furniture should be secured to a wall stud or with the right anchors for your wall type. Tell us what you have and we will quote it with the assembly. Our guide to anchoring a dresser or bookcase explains how it works.",
      },
    ],
    guide: { slug: "how-to-anchor-a-dresser-or-bookcase-to-a-wall", label: "How to anchor a dresser or bookcase to a wall" },
    localFacts: [],
    jobs: [],
  },
  {
    "slug": "oakland-furniture-assembly",
    "name": "Oakland",
    "ready": true,
    "service": "furniture-assembly",
    "metaTitle": "Furniture Assembly in Oakland, Pittsburgh | Fixium Craft",
    "description": "Furniture assembly for Oakland apartments, student rentals and offices in Pittsburgh. Beds, desks, IKEA storage and office chairs. Upfront quotes from $59.",
    "h1": "Furniture Assembly in Oakland, Pittsburgh",
    "intro": "Moving into an apartment near Pitt or Carnegie Mellon, furnishing a rental, or setting up a small office? Fixium Craft assembles flat-pack furniture in Oakland. Share your product list, move-in date and building access details for an upfront quote.",
    "sections": [
      {
        "heading": "Assembly near Oakland's universities and offices",
        "paragraphs": [
          "Oakland includes North, Central, West and South Oakland, with university buildings, healthcare facilities, offices and residential streets. We serve homes, apartments and offices by appointment; there is no affiliation with the universities or hospitals.",
          "For student apartments and shared rentals, choose furniture that will fit the room and leave a work area for assembly. If the elevator or loading area must be reserved, arrange it before the appointment."
        ]
      },
      {
        "heading": "Student apartments, rentals and office furniture",
        "bullets": [
          "Bed frames, desks and desk chairs for study and home-office space",
          "Dressers, bookcases, small tables and freestanding storage",
          "IKEA and other flat-pack furniture for furnished rentals",
          "Office chairs, desks and conference tables, individually or in batches"
        ]
      },
      {
        "heading": "Plan around move-in and building access",
        "paragraphs": [
          "If your items are arriving on different dates, book after the last delivery. Send the item count and product links, plus any elevator reservation, stair access or parking instructions. We will confirm the visit length and price before work.",
          "General furniture assembly starts at $59. Multiple items and larger installations are quoted separately. Required furniture anchoring is assessed according to the manufacturer instructions and building rules."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can you assemble furniture in a student apartment?",
        "answer": "Yes. Confirm that the boxes are inside the unit, share the building access details, and tell us if the lease restricts wall attachment."
      },
      {
        "question": "Can several roommates share an appointment?",
        "answer": "Send one combined list with the room for each item. We can quote the complete visit subject to availability."
      },
      {
        "question": "Do you assemble office desks and chairs near Oakland?",
        "answer": "Yes. Send quantities, product links and delivery timing so we can plan the assembly."
      }
    ],
    "guide": {
      "slug": "how-to-assemble-flat-pack-furniture",
      "label": "How to assemble flat-pack furniture"
    },
    "localFacts": [],
    "jobs": []
  },
  {
    "slug": "greenfield-furniture-assembly",
    "name": "Greenfield",
    "ready": true,
    "service": "furniture-assembly",
    "metaTitle": "Furniture Assembly in Greenfield, Pittsburgh | Fixium Craft",
    "description": "Local furniture assembly in Greenfield, Pittsburgh. Get help with dressers, beds, desks, shelving and patio furniture. Flat-rate quotes from $59.",
    "h1": "Furniture Assembly in Greenfield, Pittsburgh",
    "intro": "Need a new dresser, bed or desk put together in Greenfield? Fixium Craft comes to you for furniture assembly, from a single flat-pack item to several rooms, with an agreed price before work begins.",
    "sections": [
      {
        "heading": "Furniture assembly for Greenfield homes",
        "paragraphs": [
          "Greenfield is a residential neighborhood next to Squirrel Hill, Hazelwood and Schenley Park. For homes with steps, tight hallways or rooms on different levels, plan which room the furniture will be built in before we arrive.",
          "If a large item cannot easily pass through a doorway once assembled, the product instructions and box dimensions help us plan where to open and build it."
        ]
      },
      {
        "heading": "Popular jobs for homeowners",
        "bullets": [
          "Bedroom sets, bed frames, dressers and nightstands",
          "Desks and storage for home offices",
          "Bookcases and shelving units",
          "Dining furniture and outdoor patio sets",
          "IKEA and other ready-to-assemble furniture"
        ]
      },
      {
        "heading": "Planning an assembly visit",
        "paragraphs": [
          "Send a photo of the packaging or the product link, tell us the destination room, and mention any stairs or difficult parking. If the furniture needs wall attachment, identify the wall material if you know it and share any owner restrictions.",
          "Furniture assembly begins at $59 for straightforward jobs; the final flat-rate quote depends on the pieces, complexity and any separately agreed work."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can you assemble furniture in an upstairs room?",
        "answer": "Yes. Tell us about stair and doorway widths and whether the boxes are already in the room. We will confirm any carrying or access requirements in the quote."
      },
      {
        "question": "Do you assemble patio furniture?",
        "answer": "Yes. Send the product link and indicate whether the pieces will be built outdoors or in another suitable workspace."
      },
      {
        "question": "Can you help with IKEA furniture in Greenfield?",
        "answer": "Yes. Share the article numbers or product links so we can review the specific assembly and attachment instructions."
      }
    ],
    "guide": {
      "slug": "how-to-assemble-flat-pack-furniture",
      "label": "Preparing for flat-pack furniture assembly"
    },
    "localFacts": [],
    "jobs": []
  },
  {
    "slug": "point-breeze-furniture-assembly",
    "name": "Point Breeze",
    "ready": true,
    "service": "furniture-assembly",
    "metaTitle": "Furniture Assembly in Point Breeze, Pittsburgh | Fixium Craft",
    "description": "Furniture assembly in Point Breeze, Pittsburgh for houses and apartments. IKEA wardrobes, dressers, dining sets and storage. Get an upfront quote from $59.",
    "h1": "Furniture Assembly in Point Breeze, Pittsburgh",
    "intro": "Setting up a bedroom, dining room or home office in Point Breeze? Fixium Craft assembles flat-pack furniture and helps you plan the job around room dimensions, the wall type and your delivery schedule.",
    "sections": [
      {
        "heading": "Assembly for Point Breeze's houses and apartments",
        "paragraphs": [
          "Point Breeze is an East End neighborhood near Mellon Park and Frick Park with older houses, rowhouses and apartments. Large cabinets, wardrobes and bookcases can be sensitive to uneven floors, baseboards and room clearance.",
          "Before booking a tall cabinet or wardrobe, measure the ceiling height and width of the intended space, including trim. Tell us about the wall surface, since required attachment hardware varies by wall and product."
        ]
      },
      {
        "heading": "Furniture we can help build",
        "bullets": [
          "Wardrobes and freestanding closet storage",
          "Bookcases, dressers and bedroom furniture",
          "Dining tables, chairs and kitchen carts",
          "Desks, office chairs and storage systems",
          "IKEA, Wayfair and other boxed furniture"
        ]
      },
      {
        "heading": "A quote tailored to your pieces",
        "paragraphs": [
          "For a multi-piece order, send the product links and the planned room layout. We check the listed components, agree on the scope and confirm any wall attachment requirements before starting. Furniture assembly starts at $59; larger wardrobes and multiple items are quoted separately.",
          "When the work is complete, we check alignment and moving parts, and tidy the assembly area. Furniture that requires anti-tip anchoring should not be used until it is safely secured."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can you assemble a tall wardrobe in an older house?",
        "answer": "Send the specific wardrobe model and room measurements, including ceiling height, and note trim or unusual wall surfaces. We will review clearance and attachment requirements."
      },
      {
        "question": "Can I request assembly for several different brands?",
        "answer": "Yes. Send product links or manuals for all pieces; each will be reviewed as part of one quote."
      },
      {
        "question": "Can you anchor a bookcase or dresser?",
        "answer": "We assess the product instructions and wall type before fitting appropriate anti-tip hardware. Confirm permission if you rent."
      }
    ],
    "guide": {
      "slug": "how-to-anchor-a-dresser-or-bookcase-to-a-wall",
      "label": "Furniture anchoring guide"
    },
    "localFacts": [],
    "jobs": []
  },
  { slug: "south-side", name: "South Side", ready: false, localFacts: [], jobs: [] },
];

/** Published area pages for one service, for "Areas we serve" links. Empty until an area is ready. */
export const readyAreasFor = (service: string) => AREAS.filter((a) => a.ready && a.service === service);
