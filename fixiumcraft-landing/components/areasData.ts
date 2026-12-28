// areasData.ts — neighborhood page data. `ready: false` keeps a page noindex and out of the sitemap
// (and out of the "Areas we serve" links on service pages) until it is reviewed. To publish a page,
// set `ready: true`. Only publish a page that has real, specific local detail: never copy one
// area's text to another. Each page has its own subject (family houses, move-in week, student rentals,
// steps and stairs, old houses): keep new pages on a subject no other page covers.
export type AreaSection = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type Area = {
  slug: string; name: string; ready: boolean;
  service?: string;               // servicePillars slug this page is about, e.g. "furniture-assembly"
  metaTitle?: string; description?: string; h1?: string;
  intro?: string;                 // opening paragraph under the H1
  sections?: AreaSection[];       // body of the page, in order
  faqs?: { question: string; answer: string }[];
  photo?: { src: string; alt: string; label: string }; // one real job photo, different on every page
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
  { slug: "south-side", name: "South Side", ready: false, localFacts: [], jobs: [] },
];

/** Published area pages for one service, for "Areas we serve" links. Empty until an area is ready. */
export const readyAreasFor = (service: string) => AREAS.filter((a) => a.ready && a.service === service);
