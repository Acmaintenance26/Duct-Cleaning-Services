export type SceneKey =
  | "hvac-system"
  | "dirty-vs-clean"
  | "process"
  | "residential"
  | "commercial"
  | "equipment"
  | "airflow"
  | "explorer";

export interface ServiceDef {
  slug: string;
  name: string;
  short: string;
  description: string;
  scene: SceneKey;
  /** false = listed on the real site; true = needs owner confirmation before publishing */
  needsConfirmation: boolean;
  faq: { q: string; a: string }[];
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "duct-cleaning-dubai",
    name: "Duct Cleaning Dubai",
    short: "Professional cleaning of AC duct systems for homes and businesses.",
    description:
      "Over time, dust and debris collect inside the ducts that carry cooled air through a building. Our technicians inspect the system, open access points, loosen and extract the build-up, and check the result before they leave.",
    scene: "hvac-system",
    needsConfirmation: false,
    faq: [
      { q: "What is duct cleaning?", a: "It is the removal of dust and debris from the inside of an air conditioning duct system, including supply and return ducts, using mechanical agitation and vacuum extraction." },
      { q: "How often should ducts be cleaned?", a: "It depends on the property, occupancy, dust levels and the age of the system. An inspection is the best way to decide." },
      { q: "How long does it take?", a: "Duration depends on the size and layout of the duct system and the condition found at inspection. We confirm an expected time when we book you in." },
    ],
  },
  {
    slug: "residential-duct-cleaning",
    name: "Residential Duct Cleaning",
    short: "Duct cleaning for apartments, villas and townhouses.",
    description:
      "For tenants and homeowners. We work around your household, protect floors and furnishings, and explain what we found in plain language.",
    scene: "residential",
    needsConfirmation: false,
    faq: [
      { q: "Do I need to leave home during the work?", a: "Usually not, but we will advise when we confirm your booking." },
      { q: "Is it suitable for rented apartments?", a: "Yes. Check any building rules on contractor access and tell us when booking." },
    ],
  },
  {
    slug: "villa-duct-cleaning",
    name: "Villa Duct Cleaning",
    short: "Duct, grille and indoor unit cleaning for villas and townhouses with ducted or central AC.",
    description:
      "Most villas run several ducted units, often one per floor or zone. Each system is inspected and cleaned in turn, so you know which units and rooms were cleaned and what was found in each.",
    scene: "residential",
    needsConfirmation: false,
    faq: [],
  },
  {
    slug: "apartment-duct-cleaning",
    name: "Apartment Duct & FCU Cleaning",
    short: "Fan coil unit, duct and grille cleaning inside apartments, including district cooling buildings.",
    description:
      "Many Dubai apartments are cooled by a fan coil unit above the ceiling, fed with chilled water by the building. The fan coil unit, ducts and grilles inside your apartment are what we clean.",
    scene: "residential",
    needsConfirmation: false,
    faq: [],
  },
  {
    slug: "commercial-duct-cleaning",
    name: "Commercial Duct Cleaning",
    short: "Duct cleaning for offices, shops and commercial premises.",
    description:
      "Offices and shops often need the work arranged around opening hours. We are open 24 hours, so work can be scheduled outside business hours.",
    scene: "commercial",
    needsConfirmation: false,
    faq: [
      { q: "Can work be done outside office hours?", a: "We are open 24 hours every day, so ask us for an evening or night slot." },
      { q: "Do you handle building management approvals?", a: "Tell us the building and we will explain what access documents are usually needed." },
    ],
  },
  {
    slug: "ac-duct-cleaning",
    name: "AC Duct Cleaning",
    short: "Duct cleaning for split, ducted and central AC systems.",
    description:
      "AC cleaning and duct cleaning are different jobs. Servicing cleans the unit and its coils and filters; duct cleaning cleans the pipework that distributes the air. Many properties benefit from both.",
    scene: "dirty-vs-clean",
    needsConfirmation: false,
    faq: [
      { q: "What is the difference between AC cleaning and duct cleaning?", a: "AC cleaning covers the unit itself (filters, coils, drain). Duct cleaning covers the ducts that carry air to your rooms." },
    ],
  },
  {
    slug: "hvac-duct-cleaning",
    name: "HVAC Duct Cleaning",
    short: "Cleaning of ducted and central HVAC systems.",
    description:
      "For ducted and central systems, including air handling equipment and distribution ducts, with attention to coils, filters and access points.",
    scene: "process",
    needsConfirmation: false,
    faq: [
      { q: "What equipment is used?", a: "Typically a negative-pressure vacuum unit, rotary or air-driven brushes, flexible hoses and an inspection camera. Exact equipment depends on the job." },
    ],
  },
  {
    slug: "air-duct-inspection",
    name: "Air Duct Inspection",
    short: "Camera and visual inspection of your duct system.",
    description:
      "An inspection tells you whether cleaning is needed and what condition the system is in, before you decide.",
    scene: "equipment",
    needsConfirmation: true,
    faq: [{ q: "Is inspection a separate service?", a: "PLACEHOLDER: owner to confirm whether inspection is offered separately." }],
  },
  {
    slug: "duct-sanitisation",
    name: "Duct Sanitisation",
    short: "Sanitising treatment after cleaning.",
    description: "PLACEHOLDER: owner to confirm this service and describe the treatment actually used.",
    scene: "dirty-vs-clean",
    needsConfirmation: true,
    faq: [],
  },
  {
    slug: "kitchen-exhaust-duct-cleaning",
    name: "Kitchen Exhaust Duct Cleaning",
    short: "Cleaning of kitchen exhaust ducts.",
    description: "PLACEHOLDER: owner to confirm this service is offered.",
    scene: "commercial",
    needsConfirmation: true,
    faq: [],
  },
];

/** Pages for services flagged needsConfirmation are only generated when this is true. */
export const PUBLISH_UNCONFIRMED_SERVICES = false;

export function publishedServices(): ServiceDef[] {
  return SERVICES.filter((s) => PUBLISH_UNCONFIRMED_SERVICES || !s.needsConfirmation);
}

export interface LocationDef {
  slug: string;
  name: string;
  intro: string;
  propertyTypes: string;
  note: string;
}

export const LOCATIONS: LocationDef[] = [
  { slug: "dubai-marina", name: "Dubai Marina", intro: "Dubai Marina is a dense cluster of high-rise residential towers around the waterfront.", propertyTypes: "Mostly apartments in tall towers, many with split or fan coil systems.", note: "Tower access rules and lift booking usually apply, so tell us your building when you book." },
  { slug: "jvc", name: "Jumeirah Village Circle (JVC)", intro: "JVC is a large residential community of mid-rise apartment blocks and townhouses.", propertyTypes: "Apartments, townhouses and some villas.", note: "Townhouses with ducted systems are a common reason to book an inspection." },
  { slug: "jlt", name: "Jumeirah Lake Towers (JLT)", intro: "JLT mixes residential towers with a large number of offices around its lakes.", propertyTypes: "Apartments and office units.", note: "Office units can be scheduled outside working hours." },
  { slug: "business-bay", name: "Business Bay", intro: "Business Bay combines office towers and residential towers beside the canal.", propertyTypes: "Offices, serviced units and apartments.", note: "Commercial towers often have building-management approval steps." },
  { slug: "downtown-dubai", name: "Downtown Dubai", intro: "Downtown Dubai is a central district of premium residential and commercial towers.", propertyTypes: "Apartments, offices and retail units.", note: "Most buildings have strict contractor access procedures." },
  { slug: "palm-jumeirah", name: "Palm Jumeirah", intro: "Palm Jumeirah has a mix of villas, townhouses and apartment buildings.", propertyTypes: "Villas, townhouses and apartments.", note: "Larger villas often have several duct runs and multiple AC units." },
  { slug: "arabian-ranches", name: "Arabian Ranches", intro: "Arabian Ranches is a low-rise, villa-based community.", propertyTypes: "Villas and townhouses.", note: "Villa systems commonly have longer duct runs across several rooms and floors." },
  { slug: "al-barsha", name: "Al Barsha", intro: "Al Barsha is an established residential area with apartments and villas.", propertyTypes: "Apartments and villas.", note: "Older systems may benefit from inspection before cleaning." },
];
