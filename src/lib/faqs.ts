import type { Faq } from "./services";

export const generalFaqs: { group: string; faqs: Faq[] }[] = [
  {
    group: "About HIAB hire",
    faqs: [
      {
        q: "What is a HIAB?",
        a: "A HIAB is a truck with a hydraulic loader crane mounted on it. The crane loads the item, the truck transports it and the same crane unloads and places it. HIAB is a brand name that is now used for any truck-mounted crane in New Zealand.",
      },
      {
        q: "What is the difference between a HIAB and a crane?",
        a: "A mobile crane only lifts. A HIAB lifts and transports, so one vehicle and one operator can collect your item, drive it to site and place it. For most residential and light commercial jobs that is faster and cheaper than booking a crane and a truck separately.",
      },
      {
        q: "What can you lift?",
        a: "Spa pools, hot tubs, sheds, sleepouts, portacoms, shipping containers, steel beams, trusses, machinery, generators, HVAC units, concrete products, trees and palms, signage and building materials. If you are not sure, send us a photo and the approximate weight.",
      },
      {
        q: "Is there a weight limit?",
        a: "Yes. A truck-mounted crane can lift more close to the truck and less at full reach. Tell us the item's weight and how far from the truck it needs to go, and we will confirm the lift before booking.",
      },
    ],
  },
  {
    group: "Pricing and booking",
    faqs: [
      {
        q: "How much does HIAB hire cost?",
        a: "Most jobs are priced by the hour or as a fixed price. The cost depends on travel distance, the size and weight of the load, crane reach and site access. We always give an upfront quote, approved by you before work starts.",
      },
      {
        q: "How do I get a quote?",
        a: "Call or text 022 033 4410, email info@hiabman.co.nz or use the quote form. Include what needs moving, pick-up and drop-off locations, access details and photos if you have them.",
      },
      {
        q: "Do you offer same-day service?",
        a: "Often, yes. We work 7 days and are frequently available same day or next day for urgent jobs.",
      },
      {
        q: "What areas do you cover?",
        a: "All of Auckland, including the North Shore, West Auckland, Central Auckland, East Auckland and South Auckland down to Drury and Pukekohe.",
      },
    ],
  },
  {
    group: "On the day",
    faqs: [
      {
        q: "Do I need to be home during the job?",
        a: "Someone should be on site to confirm the exact placement and access, especially for residential lifts.",
      },
      {
        q: "How should I prepare the site?",
        a: "Make sure the truck can reach the parking spot, the drop-off area is ready and level, and children and pets are kept clear. Tell us about overhead power lines, soft ground or anything buried under the driveway.",
      },
      {
        q: "Are you insured?",
        a: "Yes. HiabMan is fully insured and every lift is done by a certified HIAB operator.",
      },
    ],
  },
];
