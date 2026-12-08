/**
 * Operator credentials + trust details for the About page and blog author.
 *
 * Everything here is optional. A field only shows up on the site (About page,
 * the blog "By …" line, author box and structured data) once it has a value.
 * Until the operator details come back from the client, leave the fields out
 * and nothing renders, so the live site never shows half-filled or invented
 * information.
 *
 * To add real details, fill in the `credentials` object below (copy a field
 * off the commented example, or use a real value), then `next build`. The
 * About page, blog author line/box and schema update themselves from here.
 *
 * Related open item: real operator name + certification, crane capacity and
 * pricing are still to come from the client.
 */

export type Certification = {
  name: string; // e.g. "Certified HIAB operator"
  issuer?: string; // e.g. "NZTA"
  year?: number; // e.g. 2021
};

export type Operator = {
  name?: string; // "Harvinder Singh"
  role?: string; // "Owner & certified HIAB operator"
  since?: number; // year in the trade, e.g. 2019 -> "in the trade since 2019"
  photo?: string; // "/images/operator-portrait.webp" (WebP, in public/images)
  bio?: string; // 1-2 sentences, used in the post author box
  certifications?: Certification[];
};

export type Specs = {
  truck?: string; // "compact 3-tonne flat deck truck"
  crane?: string; // "Fassi F65 loader crane"
  liftCapacity?: string; // "2.6 t"
  reach?: string; // "6.5 m"
  deckSize?: string; // "4.0 m x 2.4 m"
};

export type Credentials = {
  operator?: Operator;
  specs?: Specs;
  insurance?: string; // "fully insured with public liability cover"
  nzbn?: string; // New Zealand Business Number
};

// Fill me in. Leave a key out (or set it undefined) until the client confirms
// it, so nothing shows up early. Example shape, ready to uncomment:
//
// export const credentials: Credentials = {
//   operator: {
//     name: "Harvinder Singh",
//     role: "Owner & certified HIAB operator",
//     since: 2019,
//     photo: "/images/operator-portrait.webp",
//     bio: "Harvinder has run this truck across Auckland for over a decade, doing everything from spa pools over fences to building site materials.",
//     certifications: [{ name: "Certified HIAB operator", issuer: "NZTA", year: 2021 }],
//   },
//   specs: {
//     truck: "a compact 3-tonne flat deck truck",
//     crane: "Fassi F65 loader crane",
//     liftCapacity: "2.6 t",
//     reach: "6.5 m",
//     deckSize: "4.0 m x 2.4 m",
//   },
//   insurance: "fully insured with public liability cover",
//   nzbn: "0111 234 567 890 123",
// };

export const credentials: Credentials = {
  // operator: { ... },
  // specs: { ... },
  // insurance: "...",
  // nzbn: "...",
};

// Present/absent helpers so the UI only renders a block once it has data.
// Everything is optional, so until the client confirms these, each returns
// false and the About page + blog author stay exactly as they are today.
export function hasOperator(): boolean {
  const o = credentials.operator;
  return !!o && !!(o.name || o.photo || o.role || o.bio || o.since || o.certifications?.length);
}

export function hasSpecs(): boolean {
  const s = credentials.specs;
  return !!s && !!(s.truck || s.crane || s.liftCapacity || s.reach || s.deckSize);
}

export function hasTrust(): boolean {
  return !!(credentials.insurance || credentials.nzbn);
}

export function hasCredentials(): boolean {
  return hasOperator() || hasSpecs() || hasTrust();
}

/**
 * The blog author for M3. Until the operator name is confirmed, this is
 * undefined and the site keeps showing the brand ("HiabMan") as author.
 * Once filled, every post is authored by the operator and the structured
 * data switches to a Person author with a link to the About page.
 */
export function blogAuthor() {
  const op = credentials.operator;
  if (!op?.name) return undefined;
  return { name: op.name, role: op.role, bio: op.bio, photo: op.photo };
}
