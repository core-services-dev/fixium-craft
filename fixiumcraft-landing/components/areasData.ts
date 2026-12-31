// areasData.ts — neighborhood page data. `ready: false` keeps a page noindex and out of the sitemap
// (and out of the "Areas we serve" links on service pages) until it is reviewed. To publish a page,
// set `ready: true`. Only publish a page that has real, specific local detail: never copy one
// area's text to another. Each page has its own subject (family houses, move-in week, student rentals,
// steps and stairs, old houses, rowhouses and lofts, new-build houses, IKEA store pickup, old doors,
// office buildings, backyards): keep new pages on a subject no other page covers.
export type AreaSection = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type Area = {
  slug: string; name: string; ready: boolean;
  place?: string;                 // full place name for areas outside the city, e.g. "Wexford, PA"
  updated?: string;               // date the page copy last changed (sitemap lastmod)
  service?: string;               // servicePillars slug this page is about, e.g. "furniture-assembly"
  metaTitle?: string; description?: string; h1?: string;
  intro?: string;                 // opening paragraph under the H1
  sections?: AreaSection[];       // body of the page, in order
  faqs?: { question: string; answer: string }[];
  photo?: { src: string; alt: string; label: string }; // a real job photo; replace with one from the area when available
  guide?: { slug: string; label: string }; // one related guide linked from the closing CTA
  localFacts: string[];          // fallback bullets for pages without `sections`
  jobs: { title: string; photo?: string; alt?: string }[]; // real completed jobs in this neighborhood
};

export const AREAS: Area[] = [
  {
    "slug": "squirrel-hill-furniture-assembly",
    "name": "Squirrel Hill",
    "ready": true,
    "service": "furniture-assembly",
    "metaTitle": "Furniture Assembly in Squirrel Hill, Pittsburgh | Fixium Craft",
    "description": "Furnishing a family house in Squirrel Hill? Kids' beds, dressers, desks and backyard sets built room by room in one booking. Flat-rate quotes from $59.",
    "h1": "Furniture Assembly in Squirrel Hill, Pittsburgh",
    "intro": "A crib for the second floor, bunk beds for the third, a trampoline for the yard. Furnishing a Squirrel Hill family house means a list, not one box, so we quote the whole list and work through the house room by room.",
    "photo": {
      "src": "/images/work/furniture-trampoline.jpg",
      "alt": "Assembled trampoline with safety net enclosure on a patio",
      "label": "Trampoline with safety net"
    },
    "sections": [
      {
        "heading": "Whole-house jobs, one booking",
        "paragraphs": [
          "Many homes north and south of Forbes Avenue are full-size family houses with three floors. Before we start, we agree which piece goes in which room, so nothing has to be carried upstairs already built.",
          "Send your list like this: \"2nd floor back room: crib and dresser. 3rd floor: twin-over-full bunk. Yard: swing seat.\" That is enough for one flat-rate price."
        ]
      },
      {
        "heading": "What we build for families",
        "bullets": [
          "Cribs, toddler beds, bunk beds and loft beds",
          "Toy storage, kids' desks and changing tables",
          "Dressers fastened to the wall in children's rooms",
          "Trampolines and backyard furniture"
        ]
      },
      {
        "heading": "Safety in kids' rooms",
        "paragraphs": [
          "Dressers and bookcases can tip when a child climbs an open drawer. We fit the anti-tip hardware that comes with the piece, or hardware suited to your wall, before we call the room finished. For bunk beds and cribs we follow the manual step by step and go over every bolt at the end."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can you finish several bedrooms in one day?",
        "answer": "Often, yes. It depends on the number of pieces and how complex they are. We give you a time estimate with the quote and tell you if a second visit makes more sense."
      },
      {
        "question": "Do you assemble cribs?",
        "answer": "Yes, following the manufacturer's manual. Please keep the manual and all the hardware, and tell us if it is a hand-me-down, because parts are sometimes missing."
      },
      {
        "question": "Should the kids be home while you work?",
        "answer": "They can be, just not in the room. There are tools, small screws and heavy panels on the floor until we finish."
      }
    ],
    "guide": {
      "slug": "how-to-anchor-a-dresser-or-bookcase-to-a-wall",
      "label": "How to anchor a dresser or bookcase to a wall"
    },
    "localFacts": [],
    "jobs": []
  },
  {
    "slug": "shadyside-furniture-assembly",
    "name": "Shadyside",
    "ready": true,
    "service": "furniture-assembly",
    "metaTitle": "Furniture Assembly in Shadyside, Pittsburgh | Fixium Craft",
    "description": "Moving into a Shadyside apartment or condo? We build your bed, dresser and sofa around move-in day, elevator slots and permit parking. Quotes from $59.",
    "h1": "Furniture Assembly in Shadyside, Pittsburgh",
    "intro": "You have the keys, the delivery window and a mattress on the floor. We build furniture in Shadyside apartments and condos, and fit the visit around your building's rules and your move-in date.",
    "photo": {
      "src": "/images/work/furniture-dresser.jpg",
      "alt": "Assembled white six-drawer dresser in a bedroom",
      "label": "Six-drawer dresser"
    },
    "sections": [
      {
        "heading": "Move-in week, in the right order",
        "paragraphs": [
          "Start with the bed, so you have somewhere to sleep. Then the dresser, so clothes leave the boxes. The desk, shelves and TV stand can wait for the same visit or the next one. Tell us your move-in date and what has been delivered, and we'll suggest an order."
        ]
      },
      {
        "heading": "Parking, buzzers and elevators",
        "bullets": [
          "Permit street? Tell us the nearest spot where a visitor can park",
          "Send the entry code, or meet us at the door if the buzzer is out",
          "If the elevator has to be booked, get the slot first and we'll match it",
          "Ask your building about quiet hours if you want an evening visit"
        ]
      },
      {
        "heading": "Making it fit a smaller apartment",
        "paragraphs": [
          "In a one-bedroom there is not much floor to work on. We open one box at a time, build close to where the piece will stand, and flatten the cardboard as we go so you can still walk through. If you are still choosing furniture, compare the assembled size with your bedroom door and hallway before you order."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can you come on the day I move in?",
        "answer": "Yes, if the slot is open and the boxes have arrived. Book as soon as you know the date, especially for the end of the month."
      },
      {
        "question": "My lease says no holes in the wall. What about the dresser?",
        "answer": "Ask your landlord, because most dressers are meant to be fastened. If the answer is no, tell us before you buy and look for a lower, wider piece that is stable as designed."
      },
      {
        "question": "What do you do with the cardboard?",
        "answer": "We flatten and clean up the packaging. If your building has a recycling room, point us to it."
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
    "slug": "oakland-furniture-assembly",
    "name": "Oakland",
    "ready": true,
    "service": "furniture-assembly",
    "metaTitle": "Furniture Assembly in Oakland, Pittsburgh | Fixium Craft",
    "description": "Furniture assembly for Oakland student apartments and shared rentals. Beds, desks and shelves for one roommate or the whole unit. Upfront quotes from $59.",
    "h1": "Furniture Assembly in Oakland, Pittsburgh",
    "intro": "Classes start soon and the bed frame is still in its box? We assemble furniture in student apartments and shared rentals around Pitt and Carnegie Mellon, for one room or a whole unit.",
    "photo": {
      "src": "/images/work/furniture-desk.jpg",
      "alt": "Assembled industrial-style desk with six drawers and open shelves",
      "label": "Desk with drawers and shelves"
    },
    "sections": [
      {
        "heading": "One visit for all the roommates",
        "paragraphs": [
          "Put everyone's furniture on one list and mark whose room each piece belongs to. We quote the whole apartment, and you split the bill however you like. It is simpler than four separate bookings.",
          "We are an independent business, not connected to any university or hospital."
        ]
      },
      {
        "heading": "A typical student room",
        "bullets": [
          "Bed frame with under-bed storage",
          "Desk and study chair",
          "Clothes rack or a small dresser",
          "Bookshelf, and a table for the shared kitchen"
        ]
      },
      {
        "heading": "Landlords furnishing a rental",
        "paragraphs": [
          "Turning a unit over between tenants? Send the order list and the date the unit is empty. We can build the beds, desks and tables before the next tenants arrive, and you can meet us or leave access instructions."
        ]
      },
      {
        "heading": "Late August and early January",
        "paragraphs": [
          "Move-in weeks are the busiest time in this part of the city. Order early, wait until every box has arrived, and book your visit before the rush if you can."
        ]
      }
    ],
    "faqs": [
      {
        "question": "I'm not in Pittsburgh yet. Can my parents or roommate book?",
        "answer": "Yes. We need the address, the product links and someone who can let us in."
      },
      {
        "question": "Can you build furniture I bought second-hand?",
        "answer": "Usually. Send photos of all the parts and the hardware first. Used flat-pack often has missing screws or worn holes, and we'll tell you if it is worth building."
      },
      {
        "question": "Can you take my furniture apart when the lease ends?",
        "answer": "Yes. We take it apart and can put it back together at your next place."
      }
    ],
    "guide": {
      "slug": "how-to-assemble-flat-pack-furniture",
      "label": "Building it yourself? Flat-pack assembly guide"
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
    "description": "Steep steps, narrow stairs, big boxes? Greenfield furniture assembly planned around the way in, plus patio sets for the back deck. Quotes from $59.",
    "h1": "Furniture Assembly in Greenfield, Pittsburgh",
    "intro": "Greenfield sits on a hill, and so do its front steps. Before we give you a price, we ask how the boxes get in, because a king bed that fits the bedroom may not fit the turn in the staircase.",
    "photo": {
      "src": "/images/work/furniture-patio-set.jpg",
      "alt": "Assembled wicker outdoor sectional with ottomans and coffee tables on a patio",
      "label": "Outdoor patio set"
    },
    "sections": [
      {
        "heading": "Getting it up the steps",
        "paragraphs": [
          "Flat-pack is easier here than furniture that comes assembled: the panels go up one at a time and the piece is built in the room. Heavy boxes can be opened by the door and carried up in parts.",
          "Tell us the number of outside steps, the width of the stairs at the tightest turn, and whether delivery left the boxes on the porch, in the garage or in the room."
        ]
      },
      {
        "heading": "Decks, porches and small yards",
        "bullets": [
          "Patio dining sets and sectionals",
          "Porch benches, gliders and deck boxes",
          "Leg levelers adjusted where the ground slopes",
          "Umbrella bases put together and set in place"
        ]
      },
      {
        "heading": "Basements and attics",
        "paragraphs": [
          "Low ceilings and steep stairs are common in finished basements and attic bedrooms. Measure the lowest point of the ceiling before you order shelving, and choose a bed frame that ships in two or more boxes."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Do you carry the boxes upstairs?",
        "answer": "Tell us the weight and the number of boxes when you ask for a quote. We'll confirm what we can carry and include it in the price, so there is no surprise at the door."
      },
      {
        "question": "There is no parking in front of my house. Is that a problem?",
        "answer": "No. Let us know where the closest legal spot is, so we can plan how to bring the tools up."
      },
      {
        "question": "Can you build patio furniture in cold weather?",
        "answer": "Yes, on a dry day. We can also build it indoors if the finished piece fits through the door."
      }
    ],
    "guide": {
      "slug": "how-to-hang-heavy-shelves-and-find-studs",
      "label": "How to hang heavy shelves and find studs"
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
    "description": "Tall bookcases, cabinets and mantels assembled in Point Breeze's older houses: uneven floors leveled, plaster walls checked first. Quotes from $59.",
    "h1": "Furniture Assembly in Point Breeze, Pittsburgh",
    "intro": "Old houses are beautiful and rarely square. In a Point Breeze living room, the sloping floor, the thick baseboard and the plaster wall can be harder than the furniture itself.",
    "photo": {
      "src": "/images/work/furniture-fireplace-mantel.jpg",
      "alt": "Finished electric fireplace mantel with spiral columns, brass studs and a wood-tone top, flames on",
      "label": "Electric fireplace mantel"
    },
    "sections": [
      {
        "heading": "When the floor is not level",
        "paragraphs": [
          "A bookcase that stands straight in the showroom can lean in a hundred-year-old living room. We check with a level, shim the base, and only then hang doors or load shelves. Doors that will not line up are usually a floor problem, not a furniture problem."
        ]
      },
      {
        "heading": "Baseboards, radiators and plaster",
        "bullets": [
          "Deep baseboards keep tall pieces away from the wall: measure how far yours sticks out",
          "Leave space around radiators and floor vents",
          "Plaster on lath needs different fasteners than drywall, so send a photo of the wall",
          "Picture rails and crown molding take away from the usable height"
        ]
      },
      {
        "heading": "Pieces that suit these rooms",
        "bullets": [
          "Library-style bookcases, single or side by side",
          "China cabinets, sideboards and dining sets",
          "Electric fireplaces with a mantel",
          "Freestanding wardrobes for bedrooms with small closets"
        ]
      }
    ],
    "faqs": [
      {
        "question": "Can you fasten a bookcase to a plaster wall?",
        "answer": "In most cases, yes. We look for solid framing behind the plaster first. If there is nothing to fasten to at that spot, we'll suggest moving the piece or another way to secure it."
      },
      {
        "question": "How do I know if a tall cabinet will fit?",
        "answer": "Measure floor to ceiling in both corners, because they are often different, and take off the height of any molding. Send us both numbers with the product link."
      },
      {
        "question": "Will you damage the hardwood floor?",
        "answer": "We build on a blanket or on the flattened cardboard and lift pieces into place instead of dragging them. If you want felt pads under the feet, have them ready and we'll put them on."
      }
    ],
    "guide": {
      "slug": "how-to-anchor-a-dresser-or-bookcase-to-a-wall",
      "label": "Furniture anchoring guide"
    },
    "localFacts": [],
    "jobs": []
  },
  {
    slug: "lawrenceville-furniture-assembly",
    name: "Lawrenceville",
    ready: true,
    updated: "2026-12-30",
    service: "furniture-assembly",
    metaTitle: "Furniture Assembly in Lawrenceville, Pittsburgh | Fixium Craft",
    description: "Narrow rowhouse or open loft in Lawrenceville? Sofas, wall storage and room dividers measured first, then built in place. Flat-rate quotes from $59.",
    h1: "Furniture Assembly in Lawrenceville, Pittsburgh",
    intro: "A narrow brick rowhouse and a new open-plan loft need opposite things from furniture. One is short on width, the other is short on walls. Tell us which one you live in and we'll plan the build around it.",
    photo: { src: "/images/work/furniture-fireplace-mantel-after.jpg", alt: "Assembled white electric fireplace mantel with twisted columns under a wall-mounted TV", label: "Electric fireplace mantel" },
    sections: [
      {
        heading: "In a rowhouse: measure the width",
        paragraphs: [
          "Older rowhouses here often have a tight front hall and one main room from front to back. A sofa that looks modest online can block the path to the kitchen. Before you order, mark its outline on the floor with tape and walk around it.",
          "Tall and shallow usually works better than low and deep. A narrow wardrobe or a wall of shelves leaves you room to pass.",
        ],
      },
      {
        heading: "In a loft or new apartment: make the rooms yourself",
        bullets: [
          "Open shelving used as a divider between the bed and the living area",
          "Murphy beds and sofa beds: send the model first, because many have to be fixed to the structure",
          "Kitchen islands and bar stools",
          "Freestanding closets where the bedroom has none",
        ],
      },
      {
        heading: "Check the wall before you buy wall storage",
        paragraphs: [
          "Exposed brick, concrete and metal studs are all possible in converted and newer buildings, and each one needs its own fasteners. Send a close photo of the wall. In a rental, ask the building in writing what you may drill into.",
        ],
      },
    ],
    faqs: [
      { question: "Can a tall shelf stand in the middle of the room as a divider?", answer: "Only if the manufacturer allows it. Many shelves must be fastened to a wall or ceiling. Send us the model and we'll check the manual before you rely on it." },
      { question: "Can you attach furniture to exposed brick?", answer: "Sometimes. It depends on the condition of the brick and the weight of the piece. Old brick can crumble, so we look at a photo first and tell you if a freestanding piece is safer." },
      { question: "My sofa won't go through the front door. Can you help?", answer: "If it was made to come apart, we can take off the legs, arms or back and put it together inside. If the frame is one piece, we'll say so. We don't cut furniture frames." },
    ],
    guide: { slug: "how-to-hang-heavy-shelves-and-find-studs", label: "How to find studs and hang heavy shelves" },
    localFacts: [],
    jobs: [],
  },
  {
    slug: "cranberry-township-furniture-assembly",
    name: "Cranberry Township",
    place: "Cranberry Township, PA",
    ready: true,
    updated: "2026-12-30",
    service: "furniture-assembly",
    metaTitle: "Furniture Assembly in Cranberry Township, PA | Fixium Craft",
    description: "New house in Cranberry Township and a garage full of boxes? We sort the deliveries and build the furniture in stages, priority rooms first. From $59.",
    h1: "Furniture Assembly in Cranberry Township, PA",
    intro: "You closed on the house, and now the deliveries come from four stores over three weeks. We help new homeowners in Cranberry Township turn a garage full of boxes into rooms, without waiting for the last package.",
    photo: { src: "/images/work/furniture-trampoline.jpg", alt: "Backyard trampoline with its safety net, fully assembled", label: "Backyard trampoline" },
    sections: [
      {
        heading: "Use the garage as a sorting area",
        paragraphs: [
          "Ask the drivers to leave everything in one dry bay of the garage. Write the room on each box and photograph the labels. If a set ships in several boxes, keep them together: box 2 of 3 is the one that usually arrives late.",
        ],
      },
      {
        heading: "Two or three visits instead of one long day",
        bullets: [
          "First visit: beds and the kitchen table, so the house works",
          "Second visit: home office, living room and media furniture",
          "Last visit: basement, guest room and whatever was on back order",
        ],
      },
      {
        heading: "Finished basements and bonus rooms",
        paragraphs: [
          "Game tables, home gym equipment and sectionals are heavy, and they are hard to move once they are built. Decide where each one stands before we start, and check the ceiling height for anything you stand on or lift over your head.",
        ],
      },
      {
        heading: "Still under builder warranty?",
        paragraphs: [
          "Read what your warranty says about holes in the walls before we anchor tall furniture. It also helps to keep a note of where wires and pipes run, if the builder gave you photos of the open walls.",
        ],
      },
    ],
    faqs: [
      { question: "Do you travel to Cranberry Township from Pittsburgh?", answer: "Yes, it is part of our service area. Send your ZIP code and the item list, and we'll confirm the date and the full price before you book." },
      { question: "Can I book before everything has arrived?", answer: "Yes. Book for the pieces you have, and send tracking dates for the rest. We'd rather plan a second visit than start a set with a box missing." },
      { question: "A panel arrived damaged. Should I cancel?", answer: "Not always. Photograph it and contact the store the same day. Often we can build the other pieces and come back to that one when the replacement part arrives." },
    ],
    guide: { slug: "how-to-anchor-a-dresser-or-bookcase-to-a-wall", label: "How to anchor tall furniture safely" },
    localFacts: [],
    jobs: [],
  },
  {
    slug: "robinson-township-ikea-assembly",
    name: "Robinson Township",
    place: "Robinson Township, PA",
    ready: true,
    updated: "2026-12-30",
    service: "ikea-assembly",
    metaTitle: "IKEA Assembly in Robinson Township, PA | Fixium Craft",
    description: "Bringing IKEA boxes home in Robinson Township? What to check at pickup, how to load the car, and independent assembly at your home. Quotes from $59.",
    h1: "IKEA Assembly in Robinson Township, PA",
    intro: "The Pittsburgh-area IKEA store is right here in Robinson Township, so many people drive their furniture home themselves. We take over from there and build it in the room where it belongs.",
    photo: { src: "/images/work/furniture-dresser.jpg", alt: "White dresser with six drawers, assembled and in place", label: "Six-drawer dresser" },
    sections: [
      {
        heading: "Before you leave the parking lot",
        bullets: [
          "Match the article number on every box to your receipt",
          "Count the boxes: one bed or wardrobe can be several packages",
          "Check that slats, legs, drawer fronts and handles are there if they are sold separately",
          "Look for crushed corners while it is still easy to exchange the box",
        ],
      },
      {
        heading: "Getting it home in one piece",
        paragraphs: [
          "Long boxes should lie flat with support along their full length. A panel that hangs out of the trunk can crack at the screw holes. If it does not fit with the doors closed, ask about delivery instead.",
          "At home, leave the boxes flat and dry, and bring them into the room a few hours before we start if they were in a cold car.",
        ],
      },
      {
        heading: "Independent, and at your home",
        paragraphs: [
          "Fixium Craft is an independent business. We are not affiliated with IKEA, and we don't work inside the store. IKEA offers its own assembly option through Taskrabbit, so you can compare both before you decide.",
        ],
      },
    ],
    faqs: [
      { question: "Can you pick up my order from the IKEA store?", answer: "Our service is assembly. Please pick up the order or have it delivered, and book us for after the boxes are at your home." },
      { question: "Can I book for the same day I shop?", answer: "Ask us before you go. If there is an open slot we'll hold a time that leaves you room to load, drive and unload." },
      { question: "I started building and got stuck. Can you finish?", answer: "Yes. Stop where you are, keep all the hardware together and send photos of what is built. If a step has to be undone we'll include that in the quote." },
    ],
    guide: { slug: "ikea-pax-wardrobe-assembly-tips", label: "IKEA PAX wardrobe tips" },
    localFacts: [],
    jobs: [],
  },
  // Second wave: written and reviewed, but kept noindex until the first three are indexed.
  {
    slug: "mt-lebanon-door-repair",
    name: "Mt. Lebanon",
    place: "Mt. Lebanon, PA",
    ready: false,
    updated: "2026-12-30",
    service: "door-repair",
    metaTitle: "Door Repair in Mt. Lebanon, PA | Older Homes | Fixium Craft",
    description: "Original wood doors in a Mt. Lebanon home that rub, sag or won't latch? We repair them and keep the old hardware where we can. Quotes from $49.",
    h1: "Door Repair in Mt. Lebanon, PA",
    intro: "Many Mt. Lebanon houses were built before 1945, and plenty still have their first set of interior doors. Solid wood, good hinges, eighty years of paint. They are usually worth fixing.",
    photo: { src: "/images/work/repair-cabinet-after.jpg", alt: "Under-sink cabinet with a repaired, sealed white floor", label: "Under-sink cabinet repair" },
    sections: [
      {
        heading: "What goes wrong with an old door",
        bullets: [
          "Layers of paint make the edge too thick for the frame",
          "The house settled, and the frame is no longer square",
          "The screw holes at the top hinge wore out under a heavy door",
          "The mortise latch is dry, painted over or has a tired spring",
        ],
      },
      {
        heading: "Keeping the original hardware",
        paragraphs: [
          "Glass knobs, brass plates and ball-tip hinges are hard to match, so we try to clean, tighten and reuse them first. If a part is finished, send a photo with a ruler next to it, and we'll tell you what size to look for.",
        ],
      },
      {
        heading: "Ask about lead paint first",
        paragraphs: [
          "Paint in a house built before 1978 may contain lead. Don't sand or plane an old painted door until you know. Tell us the age of the house and whether the paint was tested. If it contains lead, that part of the work belongs with a lead-safe certified contractor.",
        ],
      },
    ],
    faqs: [
      { question: "Should I replace old wood doors with new ones?", answer: "Not because they stick. New doors rarely fit old frames without extra carpentry. Replacement makes sense when the wood is split, rotten or badly warped." },
      { question: "Can you fix a door without removing paint?", answer: "Often. Tightening a hinge, using longer screws or moving the strike plate does not touch the painted edge. We try those first." },
      { question: "Do you repair exterior doors?", answer: "We handle small repairs such as hinges, sweeps and weatherstripping. For a new exterior door, or a change to the front of a house in the historic district, check the municipality's rules first." },
    ],
    localFacts: [],
    jobs: [],
  },
  {
    slug: "downtown-strip-district-office-furniture-assembly",
    name: "Downtown & Strip District",
    ready: false,
    updated: "2026-12-30",
    service: "office-furniture-assembly",
    metaTitle: "Office Furniture Assembly Downtown Pittsburgh | Fixium Craft",
    description: "Desks and meeting tables for Downtown and Strip District offices, planned around loading docks, freight elevators and your team. Quotes from $59.",
    h1: "Office Furniture Assembly in Downtown Pittsburgh & the Strip District",
    intro: "In a Downtown tower, the desk is the easy part. The dock, the freight elevator and the front desk decide how the day goes. We settle those with you before anyone carries a box.",
    photo: { src: "/images/work/furniture-desk.jpg", alt: "Office-style desk with drawers and shelves, assembled", label: "Desk with drawers" },
    sections: [
      {
        heading: "Questions for your building manager",
        bullets: [
          "Which entrance do contractors use, and who signs us in?",
          "Does the freight elevator need a reservation?",
          "Are there hours when drilling or carts are not allowed?",
          "Do vendors have to submit paperwork before the visit? Send us the requirements before you book",
        ],
      },
      {
        heading: "Working around a team that is already there",
        paragraphs: [
          "We can build one zone at a time so people keep a place to sit. Number the desks on a simple floor plan, and tell us which ones have to be ready first.",
        ],
      },
      {
        heading: "Strip District studios and storefronts",
        paragraphs: [
          "Former warehouse spaces often have concrete floors that are not flat and long distances between outlets. We level each desk where it stands. Plan the power for sit-stand desks before you fix the layout, since we don't do electrical wiring.",
        ],
      },
    ],
    faqs: [
      { question: "Can you work before or after office hours?", answer: "Appointments run from 7 AM to 11 PM, if your building allows access. Confirm the elevator and entry times first." },
      { question: "Where should the delivery go?", answer: "To the room where it will be built, if the carrier offers it. If it stops at the dock, tell us how many boxes there are and how far they have to travel." },
      { question: "Can we start with a few desks and add more later?", answer: "Yes. Keep the product link and finish code, so the next batch matches." },
    ],
    localFacts: [],
    jobs: [],
  },
  {
    slug: "wexford-outdoor-furniture-assembly",
    name: "Wexford",
    place: "Wexford, PA",
    ready: false,
    updated: "2026-12-30",
    service: "outdoor-furniture-assembly",
    metaTitle: "Patio Furniture & Grill Assembly in Wexford, PA | Fixium Craft",
    description: "Setting up a deck or backyard in Wexford? Patio sets, grills and trampolines placed with safe clearances and built on site. Quotes from $59.",
    h1: "Patio Furniture & Grill Assembly in Wexford, PA",
    intro: "A bigger yard gives you more choices, and more ways to put the grill in the wrong place. For homes in Wexford we plan the layout with you first, then build each piece where it will stay.",
    photo: { src: "/images/work/furniture-grill.jpg", alt: "Stainless steel gas grill assembled on a wooden deck", label: "Gas grill on a deck" },
    sections: [
      {
        heading: "Plan the deck before opening the boxes",
        bullets: [
          "Grill: follow the clearance in its manual, away from siding, railings and anything overhead",
          "Dining table: leave enough space to pull out the chairs and walk behind them",
          "Sectional: look at where the sun is at the hour you will use it",
          "Deck box: keep the lid clear of the wall so it opens fully",
        ],
      },
      {
        heading: "Trampolines and a sloping lawn",
        paragraphs: [
          "Send a photo from the side, not from above, so we can see the slope. A trampoline needs level ground and open space around it, with no branches over the net. Some neighborhoods have HOA rules on backyard equipment, so check yours before you buy.",
        ],
      },
      {
        heading: "Book ahead of the first warm weekend",
        paragraphs: [
          "Order in late winter and store the boxes somewhere dry. When the weather turns, you'll be sitting outside while others wait for a delivery.",
        ],
      },
    ],
    faqs: [
      { question: "Will you connect the grill to the house gas line?", answer: "No. We build the grill and put it in place. A natural-gas connection needs a licensed plumber." },
      { question: "Can you take the set apart for winter?", answer: "Yes, if the design allows it. We bag and label the hardware so it goes back together in spring." },
      { question: "Can you move a grill or set we already have?", answer: "If it is part of the assembly visit, usually yes. Tell us the size and where it goes. Gas has to be disconnected first." },
    ],
    localFacts: [],
    jobs: [],
  },
  { slug: "south-side", name: "South Side", ready: false, localFacts: [], jobs: [] },
];

/** Full place name: city neighborhoods get "Pittsburgh, PA"; suburbs carry their own `place`. */
export const areaPlace = (a: Area) => a.place ?? `${a.name}, Pittsburgh, PA`;

/** Published area pages for one service, for "Areas we serve" links. Empty until an area is ready. */
export const readyAreasFor = (service: string) => AREAS.filter((a) => a.ready && a.service === service);
