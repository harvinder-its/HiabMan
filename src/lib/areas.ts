import type { Faq } from "./services";

export type Region = "North Shore" | "West Auckland" | "Central Auckland" | "East Auckland" | "South Auckland";

export type Area = {
  slug: string;
  name: string;
  region: Region;
  intro: string;
  local: string; // what jobs look like in this suburb
  access: string; // access and site conditions
  tip: string; // practical local tip
  jobs: string[]; // service slugs most relevant here
  nearby: string[]; // area slugs
  faqs: Faq[]; // suburb-specific questions
};

export const regions: { name: Region; blurb: string }[] = [
  { name: "North Shore", blurb: "Takapuna, Devonport, Albany and the wider North Shore." },
  { name: "West Auckland", blurb: "Henderson, New Lynn and the western suburbs." },
  { name: "Central Auckland", blurb: "Avondale and the central isthmus suburbs." },
  { name: "East Auckland", blurb: "Howick, Pakuranga, Botany Downs and Flat Bush." },
  { name: "South Auckland", blurb: "Manukau, Mangere, Papakura, Drury, Pukekohe and surrounds." },
];

export const areas: Area[] = [
  {
    slug: "north-shore",
    name: "North Shore",
    region: "North Shore",
    intro:
      "HiabMan covers the whole North Shore, from Devonport and Takapuna up to Albany. We lift, move and place heavy items for homeowners, builders and businesses right across the Shore.",
    local:
      "The North Shore mixes established family homes on sloping sections with newer townhouse developments, which means plenty of tight driveways and backyards that are only reachable over a fence. Spa pools, garden sheds and building materials for renovations are some of our most common Shore jobs.",
    access:
      "Many Shore streets run along ridges with sections dropping away behind the house, so the drop-off point is often lower than the driveway. Lifting from the street side and lowering down the slope is usually safer and quicker than trying to manoeuvre a load down a steep path by hand. Clifftop and coastal properties also tend to have mature trees and overhead lines that we plan around before the lift.",
    tip: "If you live on a shared or right-of-way driveway, let your neighbours know the day before. The truck needs to park close to the job with its stabilisers out for the duration of the lift.",
    jobs: ["spa-pool-delivery", "residential-lifting", "construction-materials-delivery"],
    nearby: ["takapuna", "devonport", "albany"],
    faqs: [
      {
        q: "Do you cover the whole North Shore, including the bays?",
        a: "Yes. We work across the North Shore, from Devonport and Takapuna through the East Coast Bays to Albany and the upper Shore.",
      },
      {
        q: "Can you lift a spa pool down a sloping North Shore section?",
        a: "Often, yes. Lowering a spa from the driveway down to a lower deck or lawn is a common Shore job. Send us photos of the slope and the final spot and we will confirm the lift.",
      },
    ],
  },
  {
    slug: "takapuna",
    name: "Takapuna",
    region: "North Shore",
    intro:
      "Need a HIAB in Takapuna? We deliver and lift spa pools, building materials and heavy items for homes and building projects around Takapuna and the surrounding beach suburbs.",
    local:
      "Takapuna has a lot of renovation and rebuild activity, with apartments, townhouses and older homes on busy streets. Builders use us to get beams, frames and materials onto site, and homeowners book us to place spa pools on decks and courtyards.",
    access:
      "Parking is the main challenge in Takapuna. Streets close to the town centre and the beach are busy, and many sections have narrow frontages with little room beside the house. A compact truck that can pull right up to the boundary means a shorter crane reach and a smaller footprint on the street while we work.",
    tip: "For jobs near the town centre, early weekday slots usually mean less traffic and easier parking for the truck.",
    jobs: ["construction-materials-delivery", "spa-pool-delivery", "residential-lifting"],
    nearby: ["devonport", "north-shore", "albany"],
    faqs: [
      {
        q: "Can you deliver building materials to a Takapuna townhouse site?",
        a: "Yes. We regularly lift materials onto tight infill sites. Tell us the site address, what needs lifting and roughly where it needs to go.",
      },
      {
        q: "Will the truck block the road in Takapuna?",
        a: "The truck needs space to park and extend its stabilisers. On busy streets we keep the setup as compact as possible, and most lifts are quick once the truck is in position.",
      },
    ],
  },
  {
    slug: "devonport",
    name: "Devonport",
    region: "North Shore",
    intro:
      "HiabMan provides HIAB truck hire in Devonport for spa pools, sheds, renovation materials and other heavy lifts on the peninsula.",
    local:
      "Devonport is known for its character villas and small, established sections. Renovations often mean materials need to be lifted over fences or onto decks without damaging old gardens, which is exactly the kind of careful lift we specialise in.",
    access:
      "Streets in Devonport are often narrow, with cars parked on both sides and old trees along the berm. Villas usually sit close to the boundary with only a narrow path down the side, so carrying anything heavy to the back of the section is hard work. Lifting over the house or fence from the street is often the simplest option.",
    tip: "Check with your neighbours about on-street parking on the day so there is a clear spot for the truck right outside the property.",
    jobs: ["residential-lifting", "construction-materials-delivery", "spa-pool-delivery"],
    nearby: ["takapuna", "north-shore"],
    faqs: [
      {
        q: "Can you lift over a villa in Devonport?",
        a: "Sometimes. It depends on the height of the house, the weight of the item and how far the crane must reach. Photos from the street and the backyard help us confirm.",
      },
      {
        q: "Do you work on heritage properties?",
        a: "Yes. We lift and place materials without touching the building. Any consent requirements for the work itself are handled by your builder or designer.",
      },
    ],
  },
  {
    slug: "albany",
    name: "Albany",
    region: "North Shore",
    intro:
      "Looking for HIAB hire in Albany? We move containers, sheds, machinery and building materials for homes, lifestyle blocks and businesses across Albany and the upper North Shore.",
    local:
      "Albany combines commercial and light industrial areas with newer housing and larger sections towards the edge of the city. We move equipment for local businesses and place sheds, sleepouts and containers on residential and lifestyle properties.",
    access:
      "Business parks in Albany usually have good truck access, which makes equipment and container moves straightforward. Out towards the rural edge, sections are larger but ground can be soft after rain, so we check where the stabilisers will sit and may use pads to spread the load on lawns and gravel.",
    tip: "For moves between a business premises and a home, tell us both addresses when you book so we can plan the route and the lift at each end.",
    jobs: ["shipping-container-transport", "machinery-transport", "shed-sleepout-relocation"],
    nearby: ["north-shore", "takapuna"],
    faqs: [
      {
        q: "Can you move equipment between Albany business premises?",
        a: "Yes. We lift equipment onto the deck, transport it and place it at the new premises, including onto loading areas.",
      },
      {
        q: "Do you deliver containers to lifestyle blocks near Albany?",
        a: "Yes. Tell us the container size and weight and where you want it, and we will check ground conditions and access before booking.",
      },
    ],
  },
  {
    slug: "henderson",
    name: "Henderson",
    region: "West Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Henderson and West Auckland for spa pools, sheds, sleepouts, containers and building materials.",
    local:
      "Henderson and the surrounding western suburbs have a mix of established homes, new infill developments and properties on sloping ground towards the Waitakere Ranges. Sleepouts, garden buildings and spa pools are frequent jobs here.",
    access:
      "West Auckland sections often slope away from the street and can be heavily planted. Steep driveways make it hard to wheel heavy items down, and clay soil can be soft after rain. We plan where the truck parks and where the stabilisers sit so the lift stays stable on sloping ground.",
    tip: "After heavy rain, let us know if the lawn or driveway is soft. We can often work from the street instead of driving onto the section.",
    jobs: ["shed-sleepout-relocation", "spa-pool-delivery", "residential-lifting"],
    nearby: ["new-lynn", "avondale"],
    faqs: [
      {
        q: "Can you place a sleepout on a sloping Henderson section?",
        a: "Yes, as long as the piles or base are ready and the building is within our lifting range at the reach needed. Send photos of the site and the building.",
      },
      {
        q: "Do you cover the wider west, like Te Atatu and Massey?",
        a: "Yes. We cover the western suburbs around Henderson as well as the rest of Auckland.",
      },
    ],
  },
  {
    slug: "new-lynn",
    name: "New Lynn",
    region: "West Auckland",
    intro:
      "Need a crane truck in New Lynn? We lift and deliver heavy items for homes, apartments and building projects in New Lynn and nearby suburbs.",
    local:
      "New Lynn has seen a lot of townhouse and apartment construction alongside older family homes. Builders use us to get materials onto tight infill sites, and homeowners book us for spa pools and garden sheds.",
    access:
      "Infill sites in New Lynn often share a driveway with several new townhouses, which leaves little room to turn or set up. Delivering materials straight to the slab or scaffold saves the crew from carrying them down a long shared drive, and a compact truck fits where larger crane trucks struggle.",
    tip: "On shared driveways, agree a time with the other households so the drive is clear of cars when the truck arrives.",
    jobs: ["construction-materials-delivery", "spa-pool-delivery", "residential-lifting"],
    nearby: ["henderson", "avondale"],
    faqs: [
      {
        q: "Can you lift materials onto scaffolding on a New Lynn build?",
        a: "Often, yes, within the crane's reach and capacity. Tell us the height, the distance from where the truck can park and the weight of each lift.",
      },
      {
        q: "Can you work on a shared driveway?",
        a: "Yes, as long as the driveway is clear and firm enough for the truck. Send a photo so we can check width and turning room.",
      },
    ],
  },
  {
    slug: "avondale",
    name: "Avondale",
    region: "Central Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Avondale for residential lifts, building materials, containers and equipment moves.",
    local:
      "Avondale has older homes, new developments and a busy light industrial area. That means a wide range of jobs, from placing spa pools and sheds in backyards to moving equipment and containers for local businesses and trades.",
    access:
      "Older Avondale homes often sit on long, narrow sections with the main yard behind the house. New developments are tighter again. For backyard placements we usually lift over the fence or the corner of the house rather than going down the side path.",
    tip: "If the item is going behind the house, measure the side path width first. If it is narrower than the item, a crane lift over is almost always the better option.",
    jobs: ["residential-lifting", "machinery-transport", "shipping-container-transport"],
    nearby: ["new-lynn", "henderson"],
    faqs: [
      {
        q: "Do you move equipment for Avondale businesses?",
        a: "Yes. We move machinery, generators and other equipment between workshops, yards and sites.",
      },
      {
        q: "Can you put a container behind a house in Avondale?",
        a: "Often, if the container is within our lifting range at the reach needed. Send us the container size and photos of the site.",
      },
    ],
  },
  {
    slug: "howick",
    name: "Howick",
    region: "East Auckland",
    intro:
      "Looking for a HIAB in Howick? We deliver and place spa pools, sheds, sleepouts and building materials across Howick and East Auckland.",
    local:
      "Howick is full of established homes with landscaped sections, fences and decks. Spa pool placements and garden buildings are some of the most common jobs here, and lifting over the fence keeps lawns and gardens intact.",
    access:
      "Howick properties tend to have well-kept gardens, retaining walls and decks that owners do not want damaged. Lifting the load over the top avoids wheeling it across lawns and paving. Coastal streets can also have overhead lines along the front boundary, which we check and plan around.",
    tip: "Move outdoor furniture, pot plants and washing lines out of the lift path before we arrive. It keeps the job quick and protects your garden.",
    jobs: ["spa-pool-delivery", "shed-sleepout-relocation", "residential-lifting"],
    nearby: ["pakuranga", "botany-downs", "flat-bush"],
    faqs: [
      {
        q: "Can you lift a spa pool onto a deck in Howick?",
        a: "Yes, as long as the deck is built to carry a full spa and the crane can reach it. Your builder should confirm the deck can take the load.",
      },
      {
        q: "Do you cover Bucklands Beach and Cockle Bay?",
        a: "Yes. We cover Howick and the surrounding East Auckland suburbs.",
      },
    ],
  },
  {
    slug: "pakuranga",
    name: "Pakuranga",
    region: "East Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Pakuranga for homeowners and builders, from spa pools to steel beams.",
    local:
      "Pakuranga has many renovation and extension projects on established sections. We help builders get beams, frames and materials onto site, and help homeowners place spa pools and sheds.",
    access:
      "Many Pakuranga homes are on flat, established sections with good driveway access, which makes for efficient lifts. Extensions often mean the drop-off point is at the back of the house, so we plan the lift over the roofline or fence and confirm the reach before the day.",
    tip: "For extensions, coordinate with your builder so the steel or frames arrive when the crew is ready to install them. It saves a second lift.",
    jobs: ["construction-materials-delivery", "spa-pool-delivery", "residential-lifting"],
    nearby: ["howick", "botany-downs"],
    faqs: [
      {
        q: "Can you lift steel beams for a Pakuranga extension?",
        a: "Yes, within the crane's capacity at the reach needed. Your builder can send us the beam sizes and weights and where they need to go.",
      },
      {
        q: "Can you deliver from Penrose or East Tamaki suppliers?",
        a: "Yes. We collect from suppliers and yards around Auckland and deliver straight to site.",
      },
    ],
  },
  {
    slug: "botany-downs",
    name: "Botany Downs",
    region: "East Auckland",
    intro:
      "Need a crane truck in Botany Downs? We lift and move heavy items for homes and businesses around Botany and East Auckland.",
    local:
      "Botany Downs is a mix of family homes and busy commercial areas. Our work here includes spa pools and sheds for homeowners and equipment moves for local businesses.",
    access:
      "Homes in Botany Downs are often on compact modern sections with fences close to the house, so backyards are reached over the fence rather than through a side gate. Commercial sites usually have good truck access but busy car parks, so timing the lift outside peak hours helps.",
    tip: "For commercial sites, book an early slot or a quiet time of day so the car park is clear around the truck.",
    jobs: ["spa-pool-delivery", "machinery-transport", "residential-lifting"],
    nearby: ["flat-bush", "howick", "pakuranga"],
    faqs: [
      {
        q: "Can you move equipment for a Botany shop or office?",
        a: "Yes. We lift and transport equipment, signage and fittings for local businesses.",
      },
      {
        q: "Can you get a spa into a small Botany Downs backyard?",
        a: "Often, yes. Lifting over the fence is usually the easiest way into a compact backyard. Send photos and we will confirm.",
      },
    ],
  },
  {
    slug: "flat-bush",
    name: "Flat Bush",
    region: "East Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Flat Bush for new builds, landscaping and backyard projects.",
    local:
      "Flat Bush is one of Auckland's newer growth areas, with lots of new homes and ongoing construction. Builders book us for materials and site containers, and new homeowners use us to place sheds, sleepouts and spa pools once the build is finished.",
    access:
      "New subdivisions in Flat Bush have good road access but tight lots, and some backyards are still being landscaped, which means soft or freshly filled ground. We check ground conditions before setting up, and lift from the driveway or street wherever possible.",
    tip: "If your landscaping is not finished, ask your landscaper whether the ground is compacted where the truck or load will sit.",
    jobs: ["construction-materials-delivery", "shed-sleepout-relocation", "shipping-container-transport"],
    nearby: ["botany-downs", "manukau", "howick"],
    faqs: [
      {
        q: "Can you place a garden shed on a new Flat Bush section?",
        a: "Yes. Have the pad or base ready and level, and we will lift the shed into position.",
      },
      {
        q: "Do you place site containers for builders in Flat Bush?",
        a: "Yes. We deliver and position site storage containers, then move them again when the build is finished.",
      },
    ],
  },
  {
    slug: "manukau",
    name: "Manukau",
    region: "South Auckland",
    intro:
      "Looking for HIAB hire in Manukau? We move machinery, containers, portacoms and building materials for businesses and homes across Manukau and South Auckland.",
    local:
      "Manukau has a large commercial and industrial base alongside residential suburbs. Equipment moves, site offices and container placements are common here, as well as residential lifts in the surrounding neighbourhoods.",
    access:
      "Industrial yards around Manukau and Wiri generally have wide gates and hard surfaces, which suits quick, efficient lifts. The main things to plan are site inductions, forklift traffic and loading zone times, so tell us about any site rules before we arrive.",
    tip: "If your site needs a safety induction or a specific entry time, include it in your booking so the truck is not held at the gate.",
    jobs: ["machinery-transport", "portacom-transport", "shipping-container-transport"],
    nearby: ["papatoetoe", "manurewa", "flat-bush"],
    faqs: [
      {
        q: "Can you move a portacom between Manukau sites?",
        a: "Yes, within our lifting range. Send the portacom size and weight and both site addresses.",
      },
      {
        q: "Do you work on industrial sites with inductions?",
        a: "Yes. Let us know the site requirements when booking and we will follow them on the day.",
      },
    ],
  },
  {
    slug: "papatoetoe",
    name: "Papatoetoe",
    region: "South Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Papatoetoe for sleepouts, sheds, spa pools and building materials.",
    local:
      "Papatoetoe has many larger, older sections, which makes it a popular area for sleepouts, extra buildings and backyard projects. We lift and place them precisely, often behind the main house.",
    access:
      "Bigger sections give room to work, but the drop-off point is often well behind the house. We plan the truck position to keep the crane reach as short as possible, which allows heavier lifts. Long driveways that are firm and straight usually let the truck get close.",
    tip: "Before moving a sleepout onto your section, check the building consent exemption rules and boundary distances. Our sleepout consent guide covers the basics.",
    jobs: ["shed-sleepout-relocation", "residential-lifting", "construction-materials-delivery"],
    nearby: ["manukau", "otahuhu", "mangere"],
    faqs: [
      {
        q: "Can you place a sleepout at the back of a Papatoetoe section?",
        a: "Often, yes. If the truck can drive down the driveway, the crane reach is shorter and heavier lifts are possible. Send photos of the driveway and backyard.",
      },
      {
        q: "Do I need consent for a sleepout in Papatoetoe?",
        a: "Small sleepouts can be exempt if they meet the national conditions, but rules apply to size, use and boundary distances. Check with Auckland Council before you buy or move one.",
      },
    ],
  },
  {
    slug: "otahuhu",
    name: "Otahuhu",
    region: "South Auckland",
    intro:
      "Need a HIAB in Otahuhu? We move equipment, containers and building materials and handle residential lifts across Otahuhu.",
    local:
      "Otahuhu sits between busy industrial areas and established residential streets. We move machinery and containers for businesses and trades, and place sleepouts, sheds and spa pools for local homes.",
    access:
      "Otahuhu's residential streets are close to major roads and industrial areas, so traffic and parking vary through the day. Older homes here often have narrow side access but reasonable street frontage, which suits lifting over the house or fence from the road.",
    tip: "Pick a time outside school drop-off and pick-up if the street is near a school. It makes setting up the truck easier and safer.",
    jobs: ["machinery-transport", "shipping-container-transport", "shed-sleepout-relocation"],
    nearby: ["mangere", "papatoetoe"],
    faqs: [
      {
        q: "Do you move machinery for Otahuhu workshops?",
        a: "Yes. We lift and transport machinery and equipment between workshops, yards and sites.",
      },
      {
        q: "Can you deliver a shed to an Otahuhu home?",
        a: "Yes. Have the base ready and we will lift the shed off the truck and place it.",
      },
    ],
  },
  {
    slug: "mangere",
    name: "Mangere",
    region: "South Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Mangere for homes, building sites and businesses near the airport and beyond.",
    local:
      "Mangere has large residential areas with plenty of sleepouts and backyard buildings, plus commercial and logistics businesses closer to the airport. We cover both residential lifts and equipment or container moves.",
    access:
      "Many Mangere homes are on generous, flat sections, which makes sleepout and shed placements straightforward. Logistics and freight areas near the airport have good truck access but strict site rules, so we confirm entry details before the job.",
    tip: "For sleepouts, have the piles or base ready and the area clear of vehicles so we can set up as close as possible.",
    jobs: ["shed-sleepout-relocation", "shipping-container-transport", "machinery-transport"],
    nearby: ["otahuhu", "papatoetoe"],
    faqs: [
      {
        q: "Can you move a sleepout from one Mangere property to another?",
        a: "Yes, if it has a solid floor frame or lifting points and is within our lifting range. Send the size, weight if known and photos of both sites.",
      },
      {
        q: "Do you work near the airport?",
        a: "Yes. We work on commercial and logistics sites around the airport area. Let us know any site entry rules when you book.",
      },
    ],
  },
  {
    slug: "manurewa",
    name: "Manurewa",
    region: "South Auckland",
    intro:
      "Looking for a crane truck in Manurewa? We lift and transport sleepouts, sheds, containers and materials across Manurewa and South Auckland.",
    local:
      "Manurewa has a strong mix of family homes and ongoing redevelopment. Sleepout placements and building material deliveries are among our most common jobs here.",
    access:
      "Redevelopment in Manurewa means older homes sit next to new multi-unit builds, so site access varies street by street. Where units share a driveway, we lift from the street to keep the drive clear for the other households.",
    tip: "If the job is part of a redevelopment, ask your builder where materials should be placed so they are not moved twice.",
    jobs: ["shed-sleepout-relocation", "construction-materials-delivery", "residential-lifting"],
    nearby: ["manukau", "papakura"],
    faqs: [
      {
        q: "Do you deliver building materials in Manurewa?",
        a: "Yes. We collect from suppliers and place materials on site where your crew needs them.",
      },
      {
        q: "Can you place a sleepout behind a Manurewa house?",
        a: "Often, by lifting over the fence or roofline. It depends on the sleepout's weight and the reach needed. Send photos and we will confirm.",
      },
    ],
  },
  {
    slug: "papakura",
    name: "Papakura",
    region: "South Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Papakura for homes, lifestyle properties and building projects.",
    local:
      "Papakura combines established suburbs with growing new subdivisions and lifestyle properties on the edge of town. We place containers, sheds and sleepouts and deliver materials to new builds.",
    access:
      "On lifestyle properties around Papakura, driveways can be long, unsealed and soft in winter. Containers and sheds are often going into paddocks or yards, so we check ground conditions and pick a firm spot for the truck before driving in.",
    tip: "For rural drop-offs, mark the exact spot for the container or shed with a peg or cone so the operator can place it first time.",
    jobs: ["shipping-container-transport", "shed-sleepout-relocation", "construction-materials-delivery"],
    nearby: ["manurewa", "drury"],
    faqs: [
      {
        q: "Can you deliver a container to a Papakura lifestyle block?",
        a: "Yes. Tell us the container size and weight and describe the driveway and ground where it is going.",
      },
      {
        q: "Do you work on unsealed driveways?",
        a: "Yes, as long as the surface is firm enough for the truck. After heavy rain, let us know so we can plan the setup.",
      },
    ],
  },
  {
    slug: "drury",
    name: "Drury",
    region: "South Auckland",
    intro:
      "Need HIAB hire in Drury? We support new builds, farms and lifestyle blocks around Drury with lifting and transport.",
    local:
      "Drury is growing fast, with new housing developments next to rural and lifestyle land. Builders use us for material deliveries, and rural clients book us for containers, portacoms and machinery.",
    access:
      "Construction areas in Drury change quickly, with new roads, temporary access and earthworks. Rural properties nearby have more space but softer ground. Clear directions to the exact drop-off point, especially on new subdivisions without finished addresses, help the truck arrive on time.",
    tip: "On new subdivisions, send a map pin or site plan with the lot number. Street numbers are not always in place yet.",
    jobs: ["construction-materials-delivery", "shipping-container-transport", "portacom-transport"],
    nearby: ["papakura", "pukekohe"],
    faqs: [
      {
        q: "Can you find a new Drury build site without a street address?",
        a: "Yes, if you send a map pin or site plan with the lot number. That is the easiest way for us to find new subdivision sites.",
      },
      {
        q: "Do you move portacoms in Drury?",
        a: "Yes. We lift and transport portacoms and site offices between sites, within our lifting range.",
      },
    ],
  },
  {
    slug: "pukekohe",
    name: "Pukekohe",
    region: "South Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Pukekohe and the surrounding rural area for containers, machinery, sheds and building materials.",
    local:
      "Pukekohe is surrounded by market gardens, farms and lifestyle blocks, so many of our jobs here involve containers, sheds, portacoms and machinery on rural properties. We also cover the growing residential areas in town.",
    access:
      "Rural Pukekohe jobs often involve gravel tracks, gates and paddocks, and ground can be soft in winter, so we choose a firm position for the stabilisers and keep the crane reach short. Town sections are more like suburban Auckland, with fences and tight backyards.",
    tip: "Make sure gates are open and stock is moved before the truck arrives, so the operator can go straight to the drop-off point.",
    jobs: ["shipping-container-transport", "machinery-transport", "shed-sleepout-relocation"],
    nearby: ["drury", "papakura"],
    faqs: [
      {
        q: "Do you travel to farms around Pukekohe?",
        a: "Yes. We cover Pukekohe and the surrounding rural area. Travel distance is included in the quote.",
      },
      {
        q: "Can you move farm machinery?",
        a: "Yes, for machinery within our lifting range. Send photos and the weight so we can plan a safe lift.",
      },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const nearbyAreas = (a: Area) => a.nearby.map(getArea).filter((x): x is Area => Boolean(x));
