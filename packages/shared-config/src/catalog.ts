export type SceneKey =
  | "hvac-system"
  | "dirty-vs-clean"
  | "process"
  | "residential"
  | "commercial"
  | "equipment"
  | "airflow"
  | "explorer"
  | "inspection"
  | "sanitisation"
  | "repair"
  | "insulation"
  | "installation"
  | "modification";

export interface ServiceDef {
  slug: string;
  name: string;
  short: string;
  description: string;
  scene: SceneKey;
  /** true = needs owner confirmation before publishing */
  needsConfirmation: boolean;
  symptoms: string[];
  steps: string[];
  faq: { q: string; a: string }[];
}

export const SERVICES: ServiceDef[] = [
  {
    slug: "duct-inspection",
    name: "Duct Inspection",
    short: "Camera and visual check of your AC ducts before any work.",
    description: "An inspection shows the actual condition of your ducts, so you can decide whether cleaning, repair or nothing at all is needed.",
    scene: "inspection",
    needsConfirmation: false,
    symptoms: ["Dust appearing around vents", "A musty or stale smell when the AC starts", "Weak airflow in one or more rooms", "You moved in or finished renovation work"],
    steps: ["Discuss what you have noticed", "Open access points or remove vent covers", "Look inside with a camera and by eye", "Explain what we found and what we recommend"],
    faq: [{ q: "Will an inspection tell me if I need cleaning?", a: "It shows the condition of the parts of the duct we can reach, which is the best basis for that decision." }, { q: "Can every duct be seen?", a: "Not always. Access depends on the duct layout and the ceiling. We tell you what could not be reached." }],
  },
  {
    slug: "duct-cleaning",
    name: "Duct Cleaning",
    short: "Removal of dust and debris from supply and return ducts.",
    description: "Dust and debris collect inside the ducts that carry cooled air through a property. We open access points, loosen the build-up, extract it with a vacuum unit and check the result.",
    scene: "process",
    needsConfirmation: false,
    symptoms: ["Visible dust inside the duct or grille", "Dust settling quickly on furniture", "Recent construction or renovation", "A long time since the ducts were last checked"],
    steps: ["Inspect the duct system", "Protect floors and furnishings", "Set up negative-pressure extraction", "Brush and agitate the duct walls", "Check the filter and inspect again"],
    faq: [{ q: "What is duct cleaning?", a: "Removing dust and debris from inside supply and return ducts using brushes or air tools and vacuum extraction." }, { q: "Is it the same as AC servicing?", a: "No. Servicing covers the unit, its filters, coils and drain. Duct cleaning covers the ducts that carry the air." }],
  },
  {
    slug: "duct-sanitisation",
    name: "Duct Sanitisation",
    short: "A treatment applied inside the ducts after cleaning.",
    description: "Sanitisation is a separate step done on a clean duct. Ask us which product is used, and read its safety information, before you approve it.",
    scene: "sanitisation",
    needsConfirmation: false,
    symptoms: ["A smell that remains after cleaning", "Moisture has been found in the duct", "You want a treatment after cleaning"],
    steps: ["Clean the duct first", "Agree the product with you", "Apply it inside the duct as the label directs", "Follow the label's waiting time before normal use"],
    faq: [{ q: "Does sanitising replace cleaning?", a: "No. Dust and debris are removed first." }, { q: "Which product do you use?", a: "Ask us for the product name and safety data sheet before the work. If anyone in your home has breathing problems or allergies, tell us and check with a doctor." }],
  },
  {
    slug: "duct-maintenance",
    name: "Duct Maintenance",
    short: "Planned checks that keep the duct system in good order.",
    description: "Regular checks of filters, dampers, joints and vents help you catch small problems early.",
    scene: "explorer",
    needsConfirmation: false,
    symptoms: ["Offices and shops with long AC running hours", "Villas with several duct runs", "Rooms that are hard to keep balanced"],
    steps: ["Check filters", "Check dampers and vents", "Look at accessible joints and insulation", "Report anything that needs cleaning or repair"],
    faq: [{ q: "How often is maintenance needed?", a: "It depends on the system, how long the AC runs and the surroundings. We suggest an interval after the first inspection." }],
  },
  {
    slug: "duct-repair",
    name: "Duct Repair",
    short: "Fixing leaking joints, loose sections and damaged ducts.",
    description: "Gaps and damaged sections let cooled air escape into the ceiling space. We find the fault, repair or replace the section and check it.",
    scene: "repair",
    needsConfirmation: false,
    symptoms: ["Weak airflow in some rooms", "Water marks or dust stains on the ceiling near ducts", "Rattling or whistling from the ceiling", "Rooms that stay warm"],
    steps: ["Locate the leak or damage", "Explain repair or replacement", "Seal, refit or replace the section", "Run the system and check the joint"],
    faq: [{ q: "Repair or replace?", a: "It depends on how far the damage goes. We show you what we found before you decide." }],
  },
  {
    slug: "duct-insulation",
    name: "Duct Insulation",
    short: "Insulating ducts, or replacing damaged insulation.",
    description: "Insulation keeps cooled air cold on its way to the room and helps prevent condensation on the duct surface.",
    scene: "insulation",
    needsConfirmation: false,
    symptoms: ["Water drops or damp patches near ducts", "Torn or missing insulation", "Rooms far from the unit are less cool"],
    steps: ["Check the existing insulation", "Remove damaged material", "Dry and prepare the duct surface", "Wrap, seal the joints and check"],
    faq: [{ q: "Why do ducts sweat?", a: "Cold duct metal meeting warm humid air forms water drops. Sound insulation with sealed joints reduces this." }],
  },
  {
    slug: "duct-installation",
    name: "Duct Installation",
    short: "New ductwork for villas, offices and shops.",
    description: "We measure the space, plan the duct route and outlets, then fit, seal, insulate and test the new ductwork.",
    scene: "installation",
    needsConfirmation: false,
    symptoms: ["New fit-out or renovation", "A room added without air supply", "Old ductwork that needs full replacement"],
    steps: ["Visit and measure", "Plan sizes, route and outlets", "Give you a written quotation", "Fit, seal and insulate", "Test airflow with you"],
    faq: [{ q: "Do you install AC units as well?", a: "This website covers ductwork. For AC units, see our main AC website." }],
  },
  {
    slug: "duct-modification",
    name: "Duct Modification",
    short: "Moving, adding or rerouting ducts and vents.",
    description: "When a layout changes, ducts and vents often need to move. We adapt the existing system and rebalance the airflow.",
    scene: "modification",
    needsConfirmation: false,
    symptoms: ["A wall has been moved or a room divided", "A vent blows onto a desk or bed", "A new room needs air"],
    steps: ["Review the existing system", "Check the system can serve the change", "Cut in, extend or reroute", "Rebalance dampers and test"],
    faq: [{ q: "Can any room get a new vent?", a: "Not always. It depends on the unit's capacity and the space available. We check before quoting." }],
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
