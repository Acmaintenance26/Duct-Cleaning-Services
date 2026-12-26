import type { AreaKind } from "./area-content";

/** Text shared by areas with the same kind of property. "{area}" is replaced with the area name. */
export const KIND_BLOCKS: Record<AreaKind, string[]> = {
  tower: [
    "## Apartment duct systems in {area}",
    "In an apartment the cooling unit is usually hidden above a hallway, kitchen or bathroom ceiling. A short supply duct carries cold air to each room, and warm air travels back through a return grille or through the ceiling space itself. Because the runs are short, one weak joint or one missing panel can affect the whole flat.",
    "The points worth checking are the return path, the filter and its frame, the first metre of supply duct beside the unit, the drain tray and line, and the neck behind each grille. Water on a ceiling can come from a drain, from chilled water pipework, from the flat above or from poor duct insulation, so the source is confirmed before any part is replaced.",
    "- Filters that do not fit the frame let dust pass around them",
    "- An open ceiling return can draw in gypsum dust and bathroom moisture",
    "- Narrow access panels may need enlarging, which is agreed with you first",
    "- Building rules decide working hours, lift use and permits",
  ],
  villa: [
    "## Villa duct systems in {area}",
    "A villa normally has more than one cooling unit, placed above bathrooms or corridors, in a roof space or on the roof. Ducts run further than in a flat, often through very hot voids, and split into many branches. A fault in one branch usually shows as a single room that stays warm, dusty or damp while the rest of the house feels fine.",
    "The points worth checking are flexible duct supports and sharp bends, plenum joints, the insulation jacket on roof runs, damper positions, drain lines and the return grille on each floor. Extensions and converted rooms deserve special attention, because they are often connected to a system that was not sized for them.",
    "- List each unit and the rooms it serves before the visit",
    "- Clear the space below access hatches and tell us about stored items",
    "- Roof work is safest in the cooler part of the day",
    "- Large homes can be completed zone by zone",
  ],
  office: [
    "## Office and shop duct systems in {area}",
    "Offices and shops usually have several fan coil or ducted units above a tiled or gypsum ceiling, each feeding a group of diffusers. Layouts change more often than the ducts do, so a new partition can leave a room without supply or without a way for air to return.",
    "The points worth checking are diffusers hidden or blocked by joinery, closed or broken dampers, disconnected flexible branches, return grilles in closed rooms, filter loading and ceiling stains. A simple plan of units and outlets makes later maintenance faster and cheaper to organise.",
    "- Plan work in zones so the business can continue",
    "- Ask building management early about permits and loading times",
    "- Cover desks, stock and equipment below the work area",
    "- Keep labelled photos for the facility or landlord file",
  ],
  mixed: [
    "## Duct systems in {area} homes and businesses",
    "Apartments generally have a hidden unit with short ducts, while villas and townhouses have longer runs across floors and often a roof space. Shops and offices add several diffusers per unit and layouts that change over time. The first step is to identify which of these you have, because the method and price follow from it.",
    "The points worth checking in any property are the filter and return path, joints near the unit, duct insulation, the drain line, dampers and the neck behind each grille. Ceiling water can have several causes, so the source is confirmed before repairs are proposed.",
    "- A photo of the unit and grilles shows whether duct work applies",
    "- Townhouses need ceiling access on more than one floor",
    "- Shops can choose a time outside trading hours",
    "- Community or building notice may be required",
  ],
};

export const VISIT_BLOCKS: string[] = [
  "## What happens when you book in {area}",
  "First, send your location, property type and a short description of the problem on WhatsApp, with photos of the grilles and any stain. We reply to agree a time, and we are open 24 hours, every day. On site the technician confirms the system type, runs the unit, looks inside accessible ducts and records what is found.",
  "You then receive an explanation of the finding and what it would take to put right. Cleaning is suggested where there are deposits, repair where there is a leak or damaged section, insulation where a surface sweats, and sanitisation only where there is a clear reason after cleaning. Work that needs a new opening, a replacement part or building approval is agreed with you before it starts.",
  "After the work the unit is run again, outlets are compared and panels and grilles are refitted. Ask for before and after photos, and keep them with your quotation. They make it easier to compare the next visit, support a talk with a landlord and show what has already been done.",
  "## Looking after your ducts between visits",
  "Check filters often during summer and after sandy weather or nearby building work. Keep doors and windows closed while cooling runs, keep extraction fans working, clear the drain line at each AC service and look at one or two grilles each month. A new smell, a drip or one room falling behind the others is worth reporting early, while the fix is still small.",
  "## How we quote in {area}",
  "A quotation is based on the number of units and outlets, the length and material of the ducts, how easy they are to reach and what the inspection shows. Ask for the scope in writing: which units are included, what is cleaned or repaired, what is left out and whether parking, permits or a new access panel are extra. When you compare offers, compare the scope first and the figure second. A very low price per outlet may not include the main duct, the return path or any photos of the result.",
];
