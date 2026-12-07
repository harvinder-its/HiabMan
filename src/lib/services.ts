export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string; // short name for nav and cards
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  cardText: string;
  image: { src: string; alt: string };
  items: string[];
  sections: { h2: string; paras: string[]; bullets?: string[] }[];
  faqs: Faq[];
  related: string[];
};

const IMG = {
  hero: "/images/hiab-truck-hire-auckland-hero.webp",
  rear: "/images/hiab-crane-truck-rear-view-auckland.webp",
  deck: "/images/hiab-truck-flat-deck-auckland.webp",
  crane: "/images/fassi-hiab-crane-truck-auckland.webp",
};

export const services: Service[] = [
  {
    slug: "hiab-truck-hire",
    name: "HIAB Truck Hire",
    metaTitle: "Crane Truck Hire With Operator Auckland | Truck With HIAB | HiabMan",
    metaDescription:
      "Hire a truck with a HIAB crane and a certified operator anywhere in Auckland. Lift, transport and place heavy items in one trip. Same-day available.",
    h1: "Crane Truck Hire With Operator in Auckland",
    eyebrow: "Truck With HIAB Crane",
    intro:
      "Need something heavy lifted, moved and placed? HiabMan provides HIAB truck hire across Auckland with a certified operator on every job. One truck, one experienced operator and a clear quote before we start.",
    cardText: "A crane truck and certified operator for lifting, transport and placement anywhere in Auckland.",
    image: { src: IMG.hero, alt: "HiabMan HIAB truck hire on a residential Auckland driveway" },
    items: ["Spa pools", "Sheds and sleepouts", "Shipping containers", "Steel beams", "Machinery", "Building materials"],
    sections: [
      {
        h2: "What is a HIAB truck?",
        paras: [
          "A HIAB is a truck with a hydraulic crane (also called a loader crane or knuckle boom crane) mounted behind the cab. The crane loads the item onto the deck, the truck drives it to your site and the same crane lifts it off and places it where you want it.",
          "Because one vehicle does the lifting and the transport, you don't need to book a separate crane, a forklift or a team of people to carry the load. That usually makes a HIAB the fastest and most cost-effective way to move heavy items that won't fit in a standard trailer. Read [what a HIAB truck is](/blog/what-is-a-hiab-truck) or compare a [HIAB vs a mobile crane](/blog/hiab-vs-crane-truck-vs-mobile-crane).",
        ],
      },
      {
        h2: "Our truck and crane",
        paras: [
          "HiabMan runs a compact flat deck truck fitted with a Fassi F65 loader crane. The smaller truck is the point: it fits down driveways and narrow streets where larger crane trucks cannot, which lets us park closer to the job and keep the crane reach short.",
          "Lifting capacity depends on how far the crane has to reach, so we confirm every job against the crane's load chart before booking. Send us the item's weight and the distance from where the truck can park, and we will tell you straight away whether it is a fit.",
        ],
      },
      {
        h2: "Why hire HiabMan",
        paras: [
          "We are a small, owner-operated business. When you call, you speak to the person who will do the job, so the details you give us are the details we work from on the day.",
        ],
        bullets: [
          "Certified HIAB operator and fully insured on every job",
          "Upfront quotes with no hidden fees, approved by you before we start",
          "Often available same day or next day for urgent work",
          "A compact truck that fits tight driveways and narrow residential sites",
          "Working 7 days across Auckland, from the North Shore to Pukekohe",
        ],
      },
      {
        h2: "How HIAB truck hire works",
        paras: [
          "Send us a call, text or quote request with what needs moving, where it is now, where it is going and any access details such as fences, slopes or overhead lines. Photos help a lot.",
          "We confirm the job is within our lifting range, give you a clear price and book a time. On the day we check the site, set up the stabilisers safely, lift the load and place it exactly where you need it.",
        ],
      },
      {
        h2: "What affects the price",
        paras: [
          "HIAB hire is usually charged by the hour or as a fixed price for the job. The main things that affect the cost are the travel distance between pick-up and drop-off, the weight and size of the item, how much reach the crane needs and how easy the site access is.",
          "Tell us those details when you ask for a quote and we will give you a firm price before any work begins. Our guide to [HIAB hire costs in Auckland](/blog/hiab-hire-cost-auckland) explains each factor, and the [site preparation checklist](/blog/how-to-prepare-your-site-for-a-hiab-lift) shows how to keep the job quick.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does it cost to hire a HIAB truck in Auckland?",
        a: "Most jobs are priced by the hour or as a fixed job price. The cost depends on travel distance, the weight and size of the load, crane reach and site access. Send us the details and we will give you an upfront quote with no hidden fees.",
      },
      {
        q: "Do I need to supply a crane operator?",
        a: "No. Every HiabMan job comes with our certified HIAB operator. You don't need a licence, a driver or a separate crane.",
      },
      {
        q: "How far can the crane reach?",
        a: "Reach and lifting capacity work together: the further the crane reaches, the less weight it can lift. Tell us the item's weight and how far it needs to go from where the truck can park, and we will confirm before booking.",
      },
      {
        q: "Can you do same-day jobs?",
        a: "Often, yes. We work 7 days and keep room in the schedule for urgent jobs. Call or text 022 033 4410 to check today's availability.",
      },
    ],
    related: ["spa-pool-delivery", "shipping-container-transport", "shed-sleepout-relocation"],
  },
  {
    slug: "spa-pool-delivery",
    name: "Spa Pool Delivery & Placement",
    metaTitle: "Spa Pool Delivery & Crane Lift Auckland | Hot Tub Moving | HiabMan",
    metaDescription:
      "Spa pool and hot tub delivery, relocation and crane placement across Auckland. Lifted over fences, houses and onto decks by a certified HIAB operator. Free quote.",
    h1: "Spa Pool Delivery and Placement in Auckland",
    eyebrow: "Spa Pools & Hot Tubs",
    intro:
      "Spa pools are heavy, awkward and expensive to damage. Our HIAB crane lifts your spa over fences, gardens and decks and sets it down exactly where it is going to live, without dragging it through the house or across the lawn.",
    cardText: "New spa deliveries, relocations and crane lifts over fences and onto decks.",
    image: { src: IMG.crane, alt: "Fassi HIAB crane used for spa pool lifting in Auckland" },
    items: ["Spa pools", "Hot tubs", "Swim spas (size dependent)", "Plunge pools", "Spa covers and steps"],
    sections: [
      {
        h2: "Spa pool lifting over fences, houses and decks",
        paras: [
          "Most backyard spas cannot be carried through a gate or around the side of a house. With a HIAB, the spa is lifted from the truck and swung over the obstacle in a controlled lift, then lowered onto its pad or deck.",
          "We specialise in tight residential access, so narrow driveways, steep sections and small backyards are everyday jobs for us.",
        ],
      },
      {
        h2: "New spa delivery and spa relocation",
        paras: [
          "Bought a spa from a retailer or a private seller? We can collect it and deliver it to your home. Moving house or changing the layout of your backyard? We can lift your existing spa, transport it across Auckland and place it at the new spot.",
        ],
        bullets: [
          "Collection from retailers, warehouses or private sellers",
          "Relocation from one property to another",
          "Repositioning within the same property",
          "Moving an old spa off the property",
        ],
      },
      {
        h2: "How to prepare for a spa lift",
        paras: [
          "Drain the spa fully before moving day (see [how to drain a spa pool](/blog/how-to-drain-a-spa-pool)) and disconnect the power (an electrician should do this). Make sure the base, pad or deck is ready and level, and let us know about overhead power lines, trees or soft ground between where the truck parks and where the spa is going.",
          "Photos of the spa, the driveway and the final position help us confirm the lift and give you an accurate quote. Our [spa pool base guide](/blog/spa-pool-base-concrete-pad-guide) covers getting the pad or deck ready, and [how to move a spa pool](/blog/how-to-move-a-spa-pool) walks through the full process.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you lift a spa pool over my house?",
        a: "In many cases, yes. It depends on the weight of the spa, the height of the house and how far the crane must reach. Send us photos and measurements and we will confirm whether the lift is possible before you book.",
      },
      {
        q: "Does the spa need to be empty?",
        a: "Yes. The spa must be fully drained and disconnected from power before we lift it. Water adds a huge amount of weight and can damage the shell.",
      },
      {
        q: "Do you work with spa pool retailers?",
        a: "Yes. We collect from retailers and warehouses and deliver directly to the customer's backyard.",
      },
    ],
    related: ["residential-lifting", "hiab-truck-hire", "shed-sleepout-relocation"],
  },
  {
    slug: "shed-sleepout-relocation",
    name: "Shed & Sleepout Relocation",
    metaTitle: "Shed & Sleepout Relocation Auckland | Cabin Transport | HiabMan",
    metaDescription:
      "Move sheds, sleepouts, cabins and small buildings across Auckland with a HIAB crane truck. Lifted, transported and placed on your site. Free quote.",
    h1: "Shed and Sleepout Relocation in Auckland",
    eyebrow: "Sheds, Sleepouts & Cabins",
    intro:
      "Whether it is a new garden shed, a built sleepout or a cabin you bought second-hand, our HIAB truck lifts it, transports it and places it on your site in one trip.",
    cardText: "Lift and move sheds, sleepouts, cabins and small buildings to their new spot.",
    image: { src: IMG.rear, alt: "HiabMan crane truck ready to relocate a sleepout in Auckland" },
    items: ["Garden sheds", "Sleepouts", "Cabins", "Kitset buildings", "Tiny homes (size dependent)", "Site offices"],
    sections: [
      {
        h2: "Moving a sleepout or cabin with a HIAB",
        paras: [
          "Sleepouts and cabins are usually built off-site or bought ready-made, which means they have to be lifted onto a truck and set down again at the other end. A HIAB does both steps itself, so there is no need to hire a separate crane at each end.",
          "We regularly place buildings on steep sections and behind houses where a bigger crane truck cannot get close.",
        ],
      },
      {
        h2: "What we need to know",
        paras: ["To quote a building move accurately, please tell us:"],
        bullets: [
          "The size of the building (length, width and height) and its approximate weight",
          "Whether it has lifting points, a skid base or a floor frame",
          "Pick-up and drop-off addresses",
          "Access at both ends: driveway width, slopes, fences, trees and power lines",
        ],
      },
      {
        h2: "Preparing the site",
        paras: [
          "Have the piles, pad or foundations ready before the building arrives, and remove anything stored inside. If the building needs to be lifted over a fence or house, let us know so we can confirm the crane reach.",
          "Before you move a sleepout onto a new section, check the [sleepout consent rules in NZ](/blog/sleepout-building-consent-rules-nz). Our step-by-step guide on [how to move a sleepout](/blog/how-to-move-a-sleepout) covers the rest.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you move a sleepout that is already built?",
        a: "Yes, as long as it is within our lifting range and has a solid floor frame or lifting points. Send us the size, weight if known and photos.",
      },
      {
        q: "Do I need council consent to move a sleepout?",
        a: "Consent rules depend on the size and use of the building. Check with Auckland Council before you move it. We handle the lifting and transport.",
      },
    ],
    related: ["residential-lifting", "portacom-transport", "hiab-truck-hire"],
  },
  {
    slug: "shipping-container-transport",
    name: "Shipping Container Transport",
    metaTitle: "Shipping Container Transport & Placement Auckland | HiabMan",
    metaDescription:
      "Shipping container delivery, relocation and placement across Auckland with a HIAB crane truck. Ideal for storage containers on residential and building sites.",
    h1: "Shipping Container Transport in Auckland",
    eyebrow: "Container Delivery & Placement",
    intro:
      "Need a storage container delivered to your backyard, farm or building site? Our HIAB truck collects the container and places it exactly where you want it, including tight residential sites.",
    cardText: "Container delivery, relocation and placement for homes, farms and building sites.",
    image: { src: IMG.deck, alt: "HiabMan flat deck truck for shipping container transport in Auckland" },
    items: ["Storage containers", "Small shipping containers", "Converted containers", "Site storage units"],
    sections: [
      {
        h2: "Container placement on residential and building sites",
        paras: [
          "Container yards often use large tilt trucks that need a lot of space to unload. A HIAB can lift the container off the deck and place it beside a house, behind a fence or in a corner of a building site where a tilt tray cannot reach.",
        ],
      },
      {
        h2: "Container sizes we move",
        paras: [
          "Smaller storage containers are well suited to our truck. Larger containers depend on weight and reach, so tell us the container size, whether it is empty or loaded, and the pick-up and drop-off locations. We will confirm the job is within our lifting range before quoting. See our [20ft container dimensions and weight guide](/blog/20ft-shipping-container-dimensions-weight) and [how to move a container on your property](/blog/how-to-move-a-shipping-container-on-your-property).",
        ],
      },
      {
        h2: "Common container jobs",
        paras: [],
        bullets: [
          "Delivering a new storage container from a supplier",
          "Moving a container from one property to another",
          "Repositioning a container on the same site",
          "Placing site storage containers for builders",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you move a 20 ft container?",
        a: "It depends on the container's weight and how far the crane needs to reach on site. Tell us the size, whether it is empty, and send photos of the site so we can confirm.",
      },
      {
        q: "Do you supply containers?",
        a: "No, we transport and place containers. If you are buying one, we can collect it from the supplier for you.",
      },
    ],
    related: ["construction-materials-delivery", "portacom-transport", "hiab-truck-hire"],
  },
  {
    slug: "construction-materials-delivery",
    name: "Construction Site Support",
    metaTitle: "Building Materials Delivery & Crane Lifting Auckland | HiabMan",
    metaDescription:
      "HIAB crane truck support for Auckland builders: steel beams, trusses, frames, panels, concrete products and building materials delivered and placed on site.",
    h1: "Construction Site Deliveries and Lifting in Auckland",
    eyebrow: "Builders & Contractors",
    intro:
      "We work alongside builders, contractors and homeowners to get heavy building materials onto site and into position, so your crew can keep working instead of carrying.",
    cardText: "Steel beams, trusses, panels and building materials lifted and placed on site.",
    image: { src: IMG.crane, alt: "HIAB crane lifting building materials on an Auckland construction site" },
    items: ["Steel beams", "Trusses and frames", "Panels and formwork", "Concrete products", "Bricks and blocks", "Pallets of materials"],
    sections: [
      {
        h2: "Steel beams, trusses and frames",
        paras: [
          "We pick up steel, trusses and frames from suppliers or your yard and lift them onto the slab, deck or scaffold, close to where they will be installed. Placing materials accurately saves hours of manual handling and reduces the risk of injury on site.",
        ],
      },
      {
        h2: "Building materials and site deliveries",
        paras: [
          "From pallets of blocks and bricks to concrete products and formwork, we deliver and place materials across residential builds, renovations and small commercial projects. New to it? Read [what a HIAB delivery includes](/blog/what-is-a-hiab-delivery).",
        ],
      },
      {
        h2: "Booking for builders",
        paras: [
          "Give us the site address, what needs lifting, approximate weights and the time window you need. For regular work, talk to us about scheduling recurring lifts around your build programme.",
        ],
        bullets: [
          "Certified operator and fully insured",
          "Compact truck for infill and residential sites",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you lift materials onto a first floor deck or scaffold?",
        a: "Yes, within the crane's reach and lifting range. Let us know the height, distance from the truck and the weight of each lift.",
      },
      {
        q: "Do you work with builders on a regular basis?",
        a: "Yes. We can book recurring lifts that fit around your build programme.",
      },
    ],
    related: ["machinery-transport", "shipping-container-transport", "hiab-truck-hire"],
  },
  {
    slug: "machinery-transport",
    name: "Machinery & Equipment Transport",
    metaTitle: "Machinery & Equipment Transport Auckland | HIAB Lifting | HiabMan",
    metaDescription:
      "Move machinery, generators, HVAC units and heavy equipment across Auckland with a HIAB crane truck. Lifted, transported and placed by a certified operator.",
    h1: "Machinery and Equipment Transport in Auckland",
    eyebrow: "Machinery, Generators & HVAC",
    intro:
      "Heavy equipment needs careful lifting and secure transport. We move machinery, generators, HVAC units and other equipment between workshops, sites and homes across Auckland.",
    cardText: "Machinery, generators, HVAC units and equipment lifted and moved safely.",
    image: { src: IMG.rear, alt: "HiabMan HIAB truck for machinery transport in Auckland" },
    items: ["Small machinery", "Generators", "HVAC and air conditioning units", "Workshop equipment", "Compressors", "Signage"],
    sections: [
      {
        h2: "Lifting and moving equipment",
        paras: [
          "We lift equipment onto the deck, secure it for transport and place it at the destination, whether that is inside a workshop door, onto a plinth or beside a building.",
        ],
      },
      {
        h2: "Generators and HVAC units",
        paras: [
          "Generators and outdoor HVAC units are often installed in tight spots between buildings or behind fences. A HIAB places them in position without the need for a large mobile crane. We regularly move equipment around commercial areas such as [Manukau](/areas/manukau), [Albany](/areas/albany) and [Avondale](/areas/avondale).",
        ],
      },
      {
        h2: "Signage and other awkward loads",
        paras: [
          "We also lift signs, trees and palms, and other items that are heavy, tall or awkward to handle. If you are not sure whether we can move it, send a photo and the approximate weight.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you move machinery that has no lifting points?",
        a: "Often yes, using the right slings and lifting gear. Send photos so we can plan a safe lift.",
      },
      {
        q: "Do you install HVAC units?",
        a: "We lift and place the unit. Installation and connection should be done by your HVAC installer, who can be on site during the lift.",
      },
    ],
    related: ["construction-materials-delivery", "hiab-truck-hire", "residential-lifting"],
  },
  {
    slug: "portacom-transport",
    name: "Portacom & Site Office Transport",
    metaTitle: "Portacom Transport & Site Office Relocation Auckland | HiabMan",
    metaDescription:
      "Portacom, site office and small cabin transport across Auckland with a HIAB crane truck. Lifted on and off the truck and placed in position. Free quote.",
    h1: "Portacom and Site Office Transport in Auckland",
    eyebrow: "Portacoms & Site Offices",
    intro:
      "Portacoms, site offices and small relocatable buildings are a natural fit for a HIAB. We lift them on, transport them and set them down level on your site.",
    cardText: "Portacoms, site offices and relocatable buildings lifted and moved.",
    image: { src: IMG.deck, alt: "HIAB flat deck truck for portacom transport in Auckland" },
    items: ["Portacoms", "Site offices", "Relocatable cabins", "Toilet blocks (size dependent)"],
    sections: [
      {
        h2: "Relocating portacoms between sites",
        paras: [
          "Builders and businesses often need a portacom moved when one project finishes and the next one starts. We lift it from the old site, transport it and place it at the new location.",
        ],
      },
      {
        h2: "Portacoms for homes and farms",
        paras: [
          "Portacoms are also popular as home offices, studios and extra storage. Our compact truck can reach residential and lifestyle properties where larger transporters struggle, including rural sites around [Drury](/areas/drury) and [Pukekohe](/areas/pukekohe).",
        ],
      },
      {
        h2: "What to tell us",
        paras: [],
        bullets: [
          "Size of the portacom and approximate weight",
          "Pick-up and drop-off addresses",
          "Site access and where the truck can park",
          "Whether services need disconnecting first",
        ],
      },
    ],
    faqs: [
      {
        q: "How big a portacom can you move?",
        a: "It depends on the portacom's size and weight and how far the crane needs to reach. Send us the details and we will confirm.",
      },
    ],
    related: ["shed-sleepout-relocation", "shipping-container-transport", "construction-materials-delivery"],
  },
  {
    slug: "residential-lifting",
    name: "Residential & Tight Access Lifting",
    metaTitle: "Residential & Tight Access HIAB Lifting Auckland | HiabMan",
    metaDescription:
      "HIAB lifting for homeowners: tight sections, steep driveways, over fences and into backyards. Compact crane truck for residential Auckland. Same-day available.",
    h1: "Residential and Tight Access HIAB Lifting",
    eyebrow: "Homeowners & Tight Sites",
    intro:
      "Big crane trucks can't get down many Auckland driveways. Our compact HIAB is built for residential jobs: tight sections, steep driveways, narrow streets and lifts over fences.",
    cardText: "Compact crane truck for tight sections, steep driveways and lifts over fences.",
    image: { src: IMG.hero, alt: "Compact HiabMan HIAB truck on a tight residential Auckland driveway" },
    items: ["Spa pools", "Sheds", "Planter boxes and garden stone", "Trees and palms", "Outdoor furniture", "Heavy appliances"],
    sections: [
      {
        h2: "Built for tight access",
        paras: [
          "Infill housing, shared driveways and older streets make access hard across Auckland. A smaller truck can get closer to where the load needs to go, which means less crane reach and safer lifts.",
        ],
      },
      {
        h2: "Common residential jobs",
        paras: [],
        bullets: [
          "Lifting spa pools over fences and onto decks",
          "Placing garden sheds and sleepouts",
          "Moving heavy planters, stone and landscaping materials",
          "Lifting trees and palms into position",
          "Moving heavy items between properties",
        ],
      },
      {
        h2: "Safety on residential sites",
        paras: [
          "Before every lift we check the ground, overhead power lines and the path of the load. Please keep children and pets clear of the work area and let us know about anything buried under the driveway, such as water tanks or pipes. Our [HIAB site preparation checklist](/blog/how-to-prepare-your-site-for-a-hiab-lift) lists everything to check.",
        ],
      },
    ],
    faqs: [
      {
        q: "My driveway is narrow and steep. Can your truck get in?",
        a: "Our compact truck handles many driveways that larger crane trucks can't. Send us a photo of the driveway and street and we will let you know.",
      },
      {
        q: "Can you lift over my neighbour's fence?",
        a: "Lifting over a neighbouring property needs the neighbour's permission. Once you have it, we can plan the lift.",
      },
    ],
    related: ["spa-pool-delivery", "shed-sleepout-relocation", "hiab-truck-hire"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
