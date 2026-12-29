import type { AreaKind } from "./area-content";

/** Short text shared by areas with the same kind of property. "{area}" is replaced with the area name. */
export const KIND_BLOCKS: Record<AreaKind, string[]> = {
  tower: [
    "## What we check in a {area} apartment",
    "The unit is usually above a hallway, kitchen or bathroom ceiling, so we look at the parts within reach of it first.",
    "- Filter fit and the return path",
    "- Supply joints and insulation beside the unit",
    "- Drain tray and drain line",
    "- The neck behind each grille",
  ],
  villa: [
    "## What we check in a {area} villa",
    "Each unit is traced to its rooms, then the branches are followed as far as access allows.",
    "- Plenum joints and flexible duct supports",
    "- Insulation on roof and ceiling runs",
    "- Dampers and return grilles on each floor",
    "- Drain lines and water marks",
  ],
  office: [
    "## What we check in {area} offices and shops",
    "Layout changes are compared with the outlets, because partitions often move while ducts stay put.",
    "- Blocked or hidden diffusers",
    "- Closed dampers and loose branches",
    "- Return air for enclosed rooms",
    "- Filter loading and ceiling stains",
  ],
  mixed: [
    "## What we check in {area} properties",
    "We confirm the system type first, since a flat, a townhouse and a shop need different methods.",
    "- Filter and return path",
    "- Joints and insulation near the unit",
    "- Drain line and water marks",
    "- Airflow at each grille",
  ],
};

export const VISIT_BLOCKS: string[] = [
  "## Booking a visit in {area}",
  "Send your location, property type, the problem and a few photos on WhatsApp. Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. On site we confirm the system, run the unit, inspect what is accessible and explain the finding. Cleaning is advised for deposits, repair for leaks or damage and insulation for sweating surfaces. New openings, parts or building approvals are agreed with you before work starts. Afterwards the system is run again and panels are refitted.",
];
