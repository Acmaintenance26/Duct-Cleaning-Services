/**
 * Long-form content for duct cleaning pages by type of property.
 * Ported from the reviewed villa, apartment and commercial page copy. Statements that still need the
 * owner's confirmation are listed in docs/STAGE-4-REPORT.md under "Unconfirmed claims".
 */
export interface ServiceDetail {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  lead: string;
  intro: string[];
  signsTitle: string;
  signs: { title: string; text: string }[];
  includesTitle: string;
  includes: string[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  note: { title: string; paragraphs: string[] };
  faqs: { q: string; a: string }[];
}

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: "villa-duct-cleaning",
    name: "Villa Duct Cleaning",
    title: "Villa Duct Cleaning in Dubai",
    metaTitle: "Villa Duct Cleaning Dubai | Ducted & Central AC",
    metaDescription:
      "Duct cleaning for Dubai villas with ducted or central AC. Grilles, accessible ductwork and every indoor unit cleaned, then airflow checked room by room.",
    summary:
      "Duct, grille and indoor unit cleaning for villas and townhouses with ducted or central air conditioning.",
    lead: "Most villas run several ducted units, often one per floor or zone, each with its own run of ducts above the ceiling. Every unit and the rooms it feeds are inspected and cleaned, so no zone is left behind.",
    intro: [
      "A villa usually has more ductwork than any other kind of home: long runs to bedrooms on the upper floor, a separate system for the majlis or living areas, and sometimes a unit serving the maid's room or a garage conversion. Indoor units sit in a ceiling void, a loft space or a cupboard, and the ducts branch out from each one.",
      "Villas also take in more dust than apartments. Doors open onto gardens and driveways, sand blows in from open plots, and many communities still have building work nearby. That dust collects in the return grilles and the duct runs, and the fan sends some of it back into the rooms every time it starts.",
      "Villa duct cleaning works through each system in turn, so you know which units and rooms were cleaned and what was found in each.",
    ],
    signsTitle: "Signs a villa's ducts need attention",
    signs: [
      {
        title: "Dust on furniture soon after cleaning",
        text: "Surfaces in one part of the house need wiping far more often than others. The system serving that zone is often the cause.",
      },
      {
        title: "Dark streaks around ceiling diffusers",
        text: "Dust carried through the ducts leaves marks on the ceiling where the air comes out.",
      },
      {
        title: "One floor cooler than the other",
        text: "Blocked grilles, a clogged filter or debris in a duct run can starve rooms of air, often on the upper floor.",
      },
      {
        title: "After renovation or an extension",
        text: "New kitchens, flooring and extensions fill nearby ductwork with fine dust, even when vents were taped over.",
      },
      {
        title: "Moving into a villa",
        text: "There is rarely a record of when the ducts were last cleaned, or of what the previous occupants left in them.",
      },
      {
        title: "Musty smell when the AC starts",
        text: "Damp in an indoor unit's drain tray or coil can let mould grow. The smell then travels through every room on that system.",
      },
    ],
    includesTitle: "What villa duct cleaning covers",
    includes: [
      "Inspection of each indoor unit, its grilles and its accessible duct runs",
      "Supply and return grilles removed and cleaned in every room",
      "Dust and debris removed from accessible ductwork, system by system",
      "Each indoor unit cleaned: coil, blower and drain tray",
      "Filters cleaned or replaced",
      "Each system restarted and airflow checked at every outlet",
      "A summary of what was found on each system",
    ],
    stepsTitle: "How villa duct cleaning works",
    steps: [
      {
        title: "Tell us about the villa",
        text: "The community, the number of floors and bedrooms, and how many indoor units you have if you know.",
      },
      {
        title: "Inspection",
        text: "The technician finds each indoor unit, checks its access and looks at the grilles and duct runs it serves.",
      },
      {
        title: "Cleaning, one system at a time",
        text: "Each system is switched off and cleaned in turn, so the rest of the house can stay cool while work goes on.",
      },
      {
        title: "Check",
        text: "Every system is restarted and airflow is checked room by room before the technician leaves.",
      },
    ],
    note: {
      title: "Before the visit",
      paragraphs: [
        "Indoor units in villas are often above a bathroom or corridor ceiling, reached through an access panel, or in a loft. It helps to know where the access panels are and to clear a path to them.",
        "Ducted systems are usually cleaned room by room, so furniture directly under ceiling grilles may need moving or covering. Tell us if any room cannot be entered on the day.",
        "If only one part of the house has a problem, say so when you book. That system can be inspected first.",
      ],
    },
    faqs: [
      {
        q: "Do you clean every unit in the villa in one visit?",
        a: "That depends on how many systems the villa has and what the inspection finds. Tell us the number of floors, rooms and indoor units when you book and we will tell you how the work will be arranged.",
      },
      {
        q: "Can we stay in the villa while the ducts are cleaned?",
        a: "Yes. Systems are cleaned one at a time, so the rooms on the other systems can stay cool. Each system being cleaned is switched off until the work on it is done.",
      },
      {
        q: "Our villa has split units in some rooms and ducted AC in others. Can both be done?",
        a: "Yes. Split units have no ducts, so they are serviced instead. Mention both when you get in touch and they can be looked at on the same visit.",
      },
      {
        q: "How much does villa duct cleaning cost?",
        a: "It depends on the number of systems, outlets and how easy the units are to reach. Use the price estimator on this page: it shows a price where we have one for your villa, or tells you a short survey is needed. The final price is always confirmed before work starts.",
      },
    ],
  },
  {
    slug: "apartment-duct-cleaning",
    name: "Apartment Duct & FCU Cleaning",
    title: "Apartment Duct and Fan Coil Unit Cleaning in Dubai",
    metaTitle: "Apartment Duct & FCU Cleaning Dubai | District Cooling",
    metaDescription:
      "Fan coil unit and duct cleaning for Dubai apartments, including district cooling buildings. Coil, blower, drain tray, ducts and grilles inside your flat.",
    summary:
      "Fan coil unit, duct and grille cleaning inside apartments, including those on district or central chilled-water cooling.",
    lead: "Many Dubai apartments are cooled by a fan coil unit above the ceiling, fed with chilled water by the building. The building looks after the chilled water. The fan coil unit, ducts and grilles inside your apartment are what we clean.",
    intro: [
      "In most towers in areas like Downtown, Business Bay, JLT, Dubai Marina and JVC, the apartment has no compressor of its own. A fan coil unit, usually called an FCU, sits in the ceiling of a corridor or bathroom. It blows air across a coil filled with chilled water and pushes it through short ducts to grilles in each room.",
      "Because the FCU runs for most of the year and handles a lot of moisture, its coil and drain tray collect dust and slime. That is often the source of a musty smell, water marks on the ceiling or weak airflow, rather than the ducts themselves.",
      "Apartment cleaning covers the FCU and the ducts together, because cleaning one without the other only moves the dirt around.",
    ],
    signsTitle: "Signs an apartment's FCU or ducts need cleaning",
    signs: [
      {
        title: "Musty or damp smell from the vents",
        text: "Usually a dirty coil or a drain tray holding stagnant water inside the FCU.",
      },
      {
        title: "Water dripping from a ceiling grille",
        text: "A blocked drain line or an overflowing drain tray. Switch the AC off and get it checked.",
      },
      {
        title: "Weak airflow even on high fan",
        text: "A clogged filter or a coil packed with dust restricts the air before it reaches the ducts.",
      },
      {
        title: "Dust or black specks from the grilles",
        text: "Dust has built up in the ducts or on the blower wheel and is being blown out.",
      },
      {
        title: "Moving in or moving out",
        text: "A clean before moving in removes the last occupant's dust. Some landlords and tenancy contracts expect it at move-out.",
      },
      {
        title: "Allergies worse indoors",
        text: "Cleaning the FCU, ducts and grilles removes dust that would otherwise be blown back into the room.",
      },
    ],
    includesTitle: "What apartment duct and FCU cleaning covers",
    includes: [
      "Inspection of the FCU, its access panel, ducts and grilles",
      "FCU coil cleaned",
      "Blower wheel and fan housing cleaned",
      "Drain tray cleaned and drain line flushed",
      "Dust and debris removed from accessible ductwork",
      "Supply and return grilles removed and cleaned",
      "Filter cleaned or replaced",
      "System run and airflow checked at each outlet",
    ],
    stepsTitle: "How apartment cleaning works",
    steps: [
      {
        title: "Tell us about the apartment",
        text: "The building and area, the number of bedrooms and whether the building uses district cooling or its own chillers, if you know.",
      },
      {
        title: "Building access",
        text: "Some buildings need contractors to be registered or booked in advance. Check with your building management and tell us what they need.",
      },
      {
        title: "Cleaning",
        text: "The AC is switched off at the thermostat and the FCU, ducts and grilles are cleaned. Floors and furniture below the work are covered.",
      },
      {
        title: "Check",
        text: "The AC is switched back on and airflow and drainage are checked before the technician leaves.",
      },
    ],
    note: {
      title: "District cooling: what is yours to look after",
      paragraphs: [
        "With district cooling, the chilled water arriving at your apartment belongs to the building and the cooling provider. The FCU, thermostat, valve, ducts and grilles inside the apartment are generally the owner's or tenant's responsibility. Your tenancy contract or building rules say who arranges and pays for their cleaning.",
        "If the problem is that the chilled water itself is not cold, cleaning will not fix it. That needs building management. A technician can usually tell which side the problem is on.",
      ],
    },
    faqs: [
      {
        q: "Is an FCU the same as a split AC?",
        a: "No. A split AC has its own outdoor unit with a compressor. An FCU has no compressor. It uses chilled water supplied by the building, so it is cleaned and maintained differently.",
      },
      {
        q: "Will the cleaning make a mess in the apartment?",
        a: "The area under the FCU access panel and each grille is covered before work starts, and the technician cleans up afterwards.",
      },
      {
        q: "Do I need permission from building management?",
        a: "Many buildings ask for contractors to be registered or booked in before they arrive. Check with your building management when you book, and tell us if they need anything from us.",
      },
      {
        q: "How often should an apartment FCU be cleaned?",
        a: "There is no single rule. It depends on dust, how many people live there and whether there are pets or allergies. A musty smell, dripping water or weak airflow are good signs that it is time.",
      },
    ],
  },
  {
    slug: "commercial-duct-cleaning",
    name: "Commercial Duct Cleaning",
    title: "Commercial Duct Cleaning in Dubai",
    metaTitle: "Commercial Duct Cleaning Dubai | Offices & Shops",
    metaDescription:
      "HVAC duct cleaning for offices, shops, showrooms and clinics in Dubai. Ducts, grilles and indoor units cleaned with work planned around your opening hours.",
    summary:
      "Duct, grille and indoor unit cleaning for offices, shops, showrooms and other commercial premises.",
    lead: "For offices, shops, showrooms, clinics and other workplaces with ducted air conditioning. Work is planned around how your premises are used, so staff and customers are disturbed as little as possible.",
    intro: [
      "Commercial premises put far more air through their ducts than a home. Doors open constantly, more people bring in more dust, and the system often runs for long hours every day. Ceiling grilles darken, filters clog, and air quality and comfort complaints from staff follow.",
      "Larger premises are often split into zones, each with its own indoor unit or air handling unit and its own ducts. Working zone by zone lets the rest of the premises keep running while one area is cleaned.",
      "If you manage several sites, or want duct cleaning to happen on a regular schedule, ask us about a planned programme.",
    ],
    signsTitle: "Signs commercial ducts need cleaning",
    signs: [
      {
        title: "Dirty ceiling grilles and diffusers",
        text: "Dark marks around supply grilles are visible to customers and visitors, and show that dust is being carried through the system.",
      },
      {
        title: "Staff comfort complaints",
        text: "Stuffy rooms, dust, or some areas much warmer than others often trace back to blocked grilles, filters or duct runs.",
      },
      {
        title: "After a fit-out or refurbishment",
        text: "Partition work, ceiling changes and flooring fill ductwork with fine dust that the system then blows around the new space.",
      },
      {
        title: "Taking over premises",
        text: "When you lease a new office or shop, you rarely know the condition of the ducts or when they were last cleaned.",
      },
      {
        title: "Musty smell when the AC starts",
        text: "Moisture in indoor units or ductwork can let mould grow, which is noticed most first thing in the morning.",
      },
      {
        title: "Rising running costs",
        text: "Dirty coils and restricted airflow make the system work harder to reach the same temperature.",
      },
    ],
    includesTitle: "What commercial duct cleaning covers",
    includes: [
      "Site survey of indoor units, access points, grilles and accessible duct runs",
      "Work planned zone by zone around your opening hours",
      "Supply and return grilles removed and cleaned",
      "Dust and debris removed from accessible ductwork",
      "Indoor units cleaned: coil, blower and drain tray",
      "Filters cleaned or replaced",
      "Each zone restarted and airflow checked at every outlet",
      "A written summary of the zones cleaned and anything found that needs attention",
    ],
    stepsTitle: "How commercial duct cleaning works",
    steps: [
      {
        title: "Tell us about the premises",
        text: "The type of business, the floor area or number of rooms, and your opening hours.",
      },
      {
        title: "Site survey",
        text: "A technician looks at the system, the access to each unit and any building rules for contractors.",
      },
      {
        title: "Planned cleaning",
        text: "The work is agreed zone by zone. Visits can be arranged outside trading hours where your premises need it.",
      },
      {
        title: "Check and summary",
        text: "Each zone is restarted and checked, and you receive a summary of what was cleaned and found.",
      },
    ],
    note: {
      title: "Kitchen exhaust ducts are different",
      paragraphs: [
        "Restaurant and commercial kitchen extract ducts carry grease, not just dust. Cleaning them is a separate, specialist job from HVAC duct cleaning, with its own fire safety requirements.",
        "This page covers the air conditioning ducts that supply and return air to dining areas, offices and shop floors. If you need kitchen exhaust cleaning, ask when you get in touch and we will tell you whether we can help.",
      ],
    },
    faqs: [
      {
        q: "Can the work be done outside our opening hours?",
        a: "We are open 24 hours. Tell us your opening hours when you get in touch and we will offer times that fit around them.",
      },
      {
        q: "Do we need to close while the ducts are cleaned?",
        a: "Usually not. Working one zone at a time lets the rest of the premises stay open and cool. The survey will show how the work can be split.",
      },
      {
        q: "Can duct cleaning be done on a regular schedule?",
        a: "Ask when you get in touch. Tell us how many sites and systems you have and we will tell you what we can arrange.",
      },
      {
        q: "How much does commercial duct cleaning cost?",
        a: "It depends on the size of the premises, the number of units and outlets, and access, so commercial work is priced after a site survey. The price is agreed before any work starts.",
      },
    ],
  },
];

export function serviceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((d) => d.slug === slug);
}
