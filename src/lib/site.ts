export const site = {
  name: "HiabMan",
  legalName: "HiabMan",
  url: "https://hiabman.co.nz",
  phoneDisplay: "+64 22 033 4410",
  phoneHref: "tel:+64220334410",
  smsHref: "sms:+64220334410",
  email: "info@hiabman.co.nz",
  serviceArea: "Auckland Wide",
  availability: "7 Days · Same Day Available",
  facebook: "https://www.facebook.com/hiabman.co.nz",
  instagram: "https://www.instagram.com/hiabman.co.nz/",
  googleProfile: "https://www.google.com/maps?cid=8395208797254809960",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d408338.26448700356!2d174.39694351854973!3d-36.91085258326384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa6530679fa52e02d%3A0x7481c5ebdf9b7968!2sHiabMan%20Auckland!5e0!3m2!1sen!2snz!4v1779393662192!5m2!1sen!2snz",
};

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#what", label: "What We Lift" },
  { href: "#how", label: "How It Works" },
  { href: "#why", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
];

export const heroStats = [
  { value: "100%", label: "Certified Operator" },
  { value: "Fast", label: "Same-Day Available" },
  { value: "Auckland", label: "Wide Coverage" },
];

export const services = [
  {
    icon: "layers",
    title: "Lift & Place",
    text: "Precise crane lifting and placement of heavy items like spas, sheds, containers and machinery, exactly where you need them.",
  },
  {
    icon: "truck",
    title: "Transport & Deliver",
    text: "We pick up and deliver your goods with our HIAB truck, unloading directly to the exact spot on your property. No separate crane needed.",
  },
  {
    icon: "home",
    title: "Residential Jobs",
    text: "Tight sections, fences, steep driveways, no problem. We specialise in residential access challenges that bigger trucks simply can't manage.",
  },
  {
    icon: "truck",
    title: "Construction Support",
    text: "Steel beams, trusses, panels, formwork and building materials. We work alongside construction crews to keep your project on schedule.",
  },
] as const;

export const liftItems = [
  "Spa Pools",
  "Sheds & Sleepouts",
  "Shipping Containers",
  "Steel Beams",
  "Trusses & Frames",
  "Machinery",
  "Portacoms",
  "Concrete Products",
  "Trees & Palms",
  "Bricks & Blocks",
  "Generators",
  "HVAC Units",
  "Hot Tubs",
  "Building Materials",
  "Signage",
  "And Much More…",
];

export const reasons = [
  {
    title: "Certified & Insured",
    text: "Fully certificated HIAB operator, fully insured for your peace of mind on every job.",
  },
  {
    title: "Competitive Hourly Rates",
    text: "Transparent pricing with no hidden fees. We provide upfront quotes before work begins.",
  },
  {
    title: "Flexible Scheduling",
    text: "We work around your timeline. Often available same-day or next-day for urgent jobs.",
  },
  {
    title: "Tight Access Specialist",
    text: "Small enough to reach where the big operators can't. Driveways, narrow sections, urban sites.",
  },
];

export const steps = [
  {
    title: "Get in Touch",
    text: "Call, text or fill in the contact form with details about your job: what needs lifting, where, and when.",
  },
  {
    title: "Free Quote",
    text: "We assess your job and give you a clear, upfront quote with no hidden extras. You approve it before we start.",
  },
  {
    title: "We Show Up",
    text: "Our HIAB truck arrives on time, fully equipped. We assess site conditions and set up safely.",
  },
  {
    title: "Job Done",
    text: "We lift, place or deliver your goods exactly where you need them. Clean, professional, on time.",
  },
];

// Same testimonials as the current WordPress site. Swap for real Google reviews once confirmed.
export const testimonials = [
  {
    quote:
      "Needed a spa pool lifted over our fence onto the deck. HiabMan was prompt, professional and made a tricky job look easy. Highly recommend for anyone needing a HIAB in the area.",
    name: "Sarah M.",
    role: "Residential Customer",
  },
  {
    quote:
      "Used HiabMan to place a sleepout on our steep section. No hesitation, great communication beforehand, and the placement was spot on. Will absolutely call them again.",
    name: "James T.",
    role: "Home Owner",
  },
  {
    quote:
      "Competitive rate, showed up on time and got the steel beams onto our build site without a hitch. A reliable operator who knows what they're doing. Exactly what we needed.",
    name: "Mike R.",
    role: "Building Contractor",
  },
];

export const gallery = [
  {
    src: "/images/hiab-crane-truck-rear-view-auckland.webp",
    alt: "HiabMan Fassi HIAB crane truck, rear view in Auckland",
  },
  {
    src: "/images/hiab-truck-flat-deck-auckland.webp",
    alt: "HiabMan HIAB truck with flat deck ready for delivery",
  },
  {
    src: "/images/fassi-hiab-crane-truck-auckland.webp",
    alt: "Fassi F65 HIAB crane mounted on HiabMan truck",
  },
];

export const jobTypes = [
  "Lift & Place (On-site)",
  "Transport & Deliver",
  "Construction Site Work",
  "Residential Lift",
  "Other / Not Sure",
];

// Matches the Google Business Profile service area.
export const areasServed = [
  "Auckland",
  "North Shore",
  "Albany",
  "Takapuna",
  "Devonport",
  "Henderson",
  "New Lynn",
  "Avondale",
  "Howick",
  "Botany Downs",
  "Pakuranga",
  "Flat Bush",
  "Manukau",
  "Papatoetoe",
  "Otahuhu",
  "Mangere",
  "Manurewa",
  "Papakura",
  "Drury",
  "Pukekohe",
];
