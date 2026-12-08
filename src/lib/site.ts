export const site = {
  name: "HiabMan",
  legalName: "HiabMan",
  url: "https://hiabman.co.nz",
  phoneDisplay: "+64 22 033 4410",
  phoneHref: "tel:+64220334410",
  smsHref: "sms:+64220334410",
  email: "info@hiabman.co.nz",
  serviceArea: "Auckland Wide",
  availability: "7 days, same day available",
  facebook: "https://www.facebook.com/hiabman.co.nz",
  instagram: "https://www.instagram.com/hiabman.co.nz/",
  googleProfile: "https://www.google.com/maps?cid=8395208797254809960",
  reviewLink: "https://search.google.com/local/writereview?placeid=ChIJLeBS-nkGU6YRaHmb3-vFgXQ",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d408332.88768159744!2d174.7265725!3d-36.911857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa6530679fa52e02d%3A0x7481c5ebdf9b7968!2sHiab%20Man%20Auckland%20-%20HIAB%20Truck%20Hire!5e0!3m2!1sen!2snz!4v1796724311261!5m2!1sen!2snz",
};

// Google Tag Manager container. Call, text and form events are pushed to dataLayer
// and mapped to GA4 tags in this container, so site code stays container-agnostic.
export const gtm = {
  id: "GTM-WGP7RRTX",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", menu: "services" },
  { href: "/areas", label: "Service Areas", menu: "areas" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const heroStats = [
  { value: "100%", label: "Certified Operator" },
  { value: "Fast", label: "Same-Day Available" },
  { value: "Auckland", label: "Wide Coverage" },
];

export const services = [
  {
    icon: "layers",
    title: "Lift and place",
    text: "Precise crane lifting and placement of heavy items like spas, sheds, containers and machinery, exactly where you need them.",
  },
  {
    icon: "truck",
    title: "Transport and deliver",
    text: "We pick up and deliver your goods with our HIAB truck, unloading directly to the exact spot on your property. No separate crane needed.",
  },
  {
    icon: "home",
    title: "Residential jobs",
    text: "Tight sections, fences, steep driveways, no problem. We specialise in residential access challenges that bigger trucks simply can't manage.",
  },
  {
    icon: "truck",
    title: "Construction support",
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
    title: "Certified and insured",
    text: "Fully certificated HIAB operator, fully insured for your peace of mind on every job.",
  },
  {
    title: "Fair hourly rates",
    text: "Transparent pricing with no hidden fees. We provide upfront quotes before work begins.",
  },
  {
    title: "Flexible scheduling",
    text: "We work around your timeline. Often available same-day or next-day for urgent jobs.",
  },
  {
    title: "Tight access specialist",
    text: "Small enough to reach where the big operators can't. Driveways, narrow sections, urban sites.",
  },
];

export const steps = [
  {
    title: "Get in touch",
    text: "Call, text or fill in the contact form with details about your job: what needs lifting, where, and when.",
  },
  {
    title: "Free quote",
    text: "We assess your job and give you a clear, upfront quote with no hidden extras. You approve it before we start.",
  },
  {
    title: "We show up",
    text: "Our HIAB truck arrives on time, fully equipped. We assess site conditions and set up safely.",
  },
  {
    title: "Job done",
    text: "We lift, place or deliver your goods exactly where you need them. Clean, professional, on time.",
  },
];

// Real Google reviews from the HiabMan Business Profile (spelling tidied, wording unchanged).
export const testimonials = [
  {
    quote:
      "Thanks for all your hard work and delivering our spa pool on the desired spot without any hassle. Excellent communication beforehand. Very reasonable price. Highly recommend.",
    name: "Jaskaran Singh",
    role: "Spa pool delivery",
  },
  {
    quote: "Excellent service.",
    name: "Bhupinder Singh",
    role: "Google review",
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
    alt: "Fassi F65 loader crane mounted on the HiabMan truck",
  },
];

export const jobTypes = [
  "Lift and place (On-site)",
  "Transport and deliver",
  "Construction Site Work",
  "Residential Lift",
  "Other / Not Sure",
];

