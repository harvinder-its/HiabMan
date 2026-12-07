export type Region = "North Shore" | "West Auckland" | "Central Auckland" | "East Auckland" | "South Auckland";

export type Area = {
  slug: string;
  name: string;
  region: Region;
  intro: string;
  local: string; // what jobs look like in this suburb
  jobs: string[]; // service slugs most relevant here
  nearby: string[]; // area slugs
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
      "The North Shore mixes established family homes on sloping sections with newer townhouse developments, which means plenty of tight driveways and backyards that are only reachable over a fence. Our compact HIAB truck is well suited to these sites, and spa pools, sheds and building materials are some of our most common Shore jobs.",
    jobs: ["spa-pool-delivery", "residential-lifting", "construction-materials-delivery"],
    nearby: ["takapuna", "devonport", "albany"],
  },
  {
    slug: "takapuna",
    name: "Takapuna",
    region: "North Shore",
    intro:
      "Need a HIAB in Takapuna? We deliver and lift spa pools, building materials and heavy items for homes and building projects around Takapuna and the surrounding beach suburbs.",
    local:
      "Takapuna has a lot of renovation and rebuild activity, with apartments, townhouses and older homes on busy streets. Space to park and set up a crane can be limited, so a compact truck that can position close to the job makes a real difference here.",
    jobs: ["construction-materials-delivery", "spa-pool-delivery", "residential-lifting"],
    nearby: ["devonport", "north-shore", "albany"],
  },
  {
    slug: "devonport",
    name: "Devonport",
    region: "North Shore",
    intro:
      "HiabMan provides HIAB truck hire in Devonport for spa pools, sheds, renovation materials and other heavy lifts on the peninsula.",
    local:
      "Devonport is known for its character villas, narrow streets and small sections. Renovations often mean materials need to be lifted over fences or onto decks without damaging established gardens, which is exactly the kind of careful, tight-access lift we specialise in.",
    jobs: ["residential-lifting", "construction-materials-delivery", "spa-pool-delivery"],
    nearby: ["takapuna", "north-shore"],
  },
  {
    slug: "albany",
    name: "Albany",
    region: "North Shore",
    intro:
      "Looking for HIAB hire in Albany? We move containers, sheds, machinery and building materials for homes, lifestyle blocks and businesses across Albany and the upper North Shore.",
    local:
      "Albany combines commercial and light industrial areas with newer housing and larger sections towards the edge of the city. We regularly move equipment for local businesses and place sheds, sleepouts and containers on residential and lifestyle properties.",
    jobs: ["shipping-container-transport", "machinery-transport", "shed-sleepout-relocation"],
    nearby: ["north-shore", "takapuna"],
  },
  {
    slug: "henderson",
    name: "Henderson",
    region: "West Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Henderson and West Auckland for spa pools, sheds, sleepouts, containers and building materials.",
    local:
      "Henderson and the surrounding western suburbs have a mix of established homes, new infill developments and properties on sloping ground towards the Waitakere Ranges. Steep driveways and backyard placements are common, and our compact truck handles them well.",
    jobs: ["shed-sleepout-relocation", "spa-pool-delivery", "residential-lifting"],
    nearby: ["new-lynn", "avondale"],
  },
  {
    slug: "new-lynn",
    name: "New Lynn",
    region: "West Auckland",
    intro:
      "Need a crane truck in New Lynn? We lift and deliver heavy items for homes, apartments and building projects in New Lynn and nearby suburbs.",
    local:
      "New Lynn has seen a lot of townhouse and apartment construction, alongside older family homes. Builders use us to get materials onto tight infill sites, and homeowners book us for spa pools and garden sheds.",
    jobs: ["construction-materials-delivery", "spa-pool-delivery", "residential-lifting"],
    nearby: ["henderson", "avondale"],
  },
  {
    slug: "avondale",
    name: "Avondale",
    region: "Central Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Avondale for residential lifts, building materials, containers and equipment moves.",
    local:
      "Avondale has older homes, new developments and a busy light industrial area. That means a wide range of jobs, from placing spa pools and sheds in backyards to moving equipment and containers for local businesses.",
    jobs: ["residential-lifting", "machinery-transport", "shipping-container-transport"],
    nearby: ["new-lynn", "henderson"],
  },
  {
    slug: "howick",
    name: "Howick",
    region: "East Auckland",
    intro:
      "Looking for a HIAB in Howick? We deliver and place spa pools, sheds, sleepouts and building materials across Howick and East Auckland.",
    local:
      "Howick is full of established homes with landscaped sections, fences and decks. Spa pool placements and garden buildings are some of the most common jobs here, and lifting over the fence keeps lawns and gardens intact.",
    jobs: ["spa-pool-delivery", "shed-sleepout-relocation", "residential-lifting"],
    nearby: ["pakuranga", "botany-downs", "flat-bush"],
  },
  {
    slug: "pakuranga",
    name: "Pakuranga",
    region: "East Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Pakuranga for homeowners and builders, from spa pools to steel beams.",
    local:
      "Pakuranga has many renovation and extension projects on established sections. We help builders get beams, frames and materials onto site, and help homeowners place spa pools and sheds.",
    jobs: ["construction-materials-delivery", "spa-pool-delivery", "residential-lifting"],
    nearby: ["howick", "botany-downs"],
  },
  {
    slug: "botany-downs",
    name: "Botany Downs",
    region: "East Auckland",
    intro:
      "Need a crane truck in Botany Downs? We lift and move heavy items for homes and businesses around Botany and East Auckland.",
    local:
      "Botany Downs is a mix of family homes and busy commercial areas. Our work here includes spa pools and sheds for homeowners and equipment moves for local businesses.",
    jobs: ["spa-pool-delivery", "machinery-transport", "residential-lifting"],
    nearby: ["flat-bush", "howick", "pakuranga"],
  },
  {
    slug: "flat-bush",
    name: "Flat Bush",
    region: "East Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Flat Bush for new builds, landscaping and backyard projects.",
    local:
      "Flat Bush is one of Auckland's newer growth areas, with lots of new homes and ongoing construction. Builders book us for materials and site containers, and new homeowners use us to place sheds, sleepouts and spa pools once the build is finished.",
    jobs: ["construction-materials-delivery", "shed-sleepout-relocation", "shipping-container-transport"],
    nearby: ["botany-downs", "manukau", "howick"],
  },
  {
    slug: "manukau",
    name: "Manukau",
    region: "South Auckland",
    intro:
      "Looking for HIAB hire in Manukau? We move machinery, containers, portacoms and building materials for businesses and homes across Manukau and South Auckland.",
    local:
      "Manukau has a large commercial and industrial base alongside residential suburbs. Equipment moves, site offices and container placements are common here, as well as residential lifts in the surrounding neighbourhoods.",
    jobs: ["machinery-transport", "portacom-transport", "shipping-container-transport"],
    nearby: ["papatoetoe", "manurewa", "flat-bush"],
  },
  {
    slug: "papatoetoe",
    name: "Papatoetoe",
    region: "South Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Papatoetoe for sleepouts, sheds, spa pools and building materials.",
    local:
      "Papatoetoe has many larger older sections, which makes it a popular area for sleepouts, extra buildings and backyard projects. We lift and place them precisely, often behind the main house.",
    jobs: ["shed-sleepout-relocation", "residential-lifting", "construction-materials-delivery"],
    nearby: ["manukau", "otahuhu", "mangere"],
  },
  {
    slug: "otahuhu",
    name: "Otahuhu",
    region: "South Auckland",
    intro:
      "Need a HIAB in Otahuhu? We move equipment, containers and building materials and handle residential lifts across Otahuhu.",
    local:
      "Otahuhu sits between busy industrial areas and established residential streets. We move machinery and containers for businesses and place sleepouts, sheds and spa pools for local homes.",
    jobs: ["machinery-transport", "shipping-container-transport", "shed-sleepout-relocation"],
    nearby: ["mangere", "papatoetoe"],
  },
  {
    slug: "mangere",
    name: "Mangere",
    region: "South Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Mangere for homes, building sites and businesses near the airport and beyond.",
    local:
      "Mangere has large residential areas with plenty of sleepouts and backyard buildings, plus commercial and logistics businesses closer to the airport. We cover both residential lifts and equipment or container moves.",
    jobs: ["shed-sleepout-relocation", "shipping-container-transport", "machinery-transport"],
    nearby: ["otahuhu", "papatoetoe"],
  },
  {
    slug: "manurewa",
    name: "Manurewa",
    region: "South Auckland",
    intro:
      "Looking for a crane truck in Manurewa? We lift and transport sleepouts, sheds, containers and materials across Manurewa and South Auckland.",
    local:
      "Manurewa has a strong mix of family homes and ongoing redevelopment. Sleepout placements and building material deliveries are among our most common jobs here.",
    jobs: ["shed-sleepout-relocation", "construction-materials-delivery", "residential-lifting"],
    nearby: ["manukau", "papakura"],
  },
  {
    slug: "papakura",
    name: "Papakura",
    region: "South Auckland",
    intro:
      "HiabMan offers HIAB truck hire in Papakura for homes, lifestyle properties and building projects.",
    local:
      "Papakura combines established suburbs with growing new subdivisions and lifestyle properties on the edge of town. We place containers, sheds and sleepouts and deliver materials to new builds.",
    jobs: ["shipping-container-transport", "shed-sleepout-relocation", "construction-materials-delivery"],
    nearby: ["manurewa", "drury"],
  },
  {
    slug: "drury",
    name: "Drury",
    region: "South Auckland",
    intro:
      "Need HIAB hire in Drury? We support new builds, farms and lifestyle blocks around Drury with lifting and transport.",
    local:
      "Drury is growing fast, with new housing developments next to rural and lifestyle land. Builders use us for material deliveries, and rural clients book us for containers, portacoms and machinery.",
    jobs: ["construction-materials-delivery", "shipping-container-transport", "portacom-transport"],
    nearby: ["papakura", "pukekohe"],
  },
  {
    slug: "pukekohe",
    name: "Pukekohe",
    region: "South Auckland",
    intro:
      "HiabMan provides HIAB truck hire in Pukekohe and the surrounding rural area for containers, machinery, sheds and building materials.",
    local:
      "Pukekohe is surrounded by market gardens, farms and lifestyle blocks, so many of our jobs here involve containers, sheds, portacoms and machinery on rural properties. We also cover the growing residential areas in town.",
    jobs: ["shipping-container-transport", "machinery-transport", "shed-sleepout-relocation"],
    nearby: ["drury", "papakura"],
  },
];


export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
export const nearbyAreas = (a: Area) => a.nearby.map(getArea).filter((x): x is Area => Boolean(x));
