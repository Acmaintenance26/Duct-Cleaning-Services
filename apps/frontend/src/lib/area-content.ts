export type AreaKind = "tower" | "villa" | "office" | "mixed";

export interface AreaContent {
  kind: AreaKind;
  body: string[];
  faq: { q: string; a: string }[];
}

export const AREA_CONTENT: Record<string, AreaContent> = {
  "dubai-marina": {
    "kind": "tower",
    "body": [
      "## Homes and buildings here",
      "Most homes are apartments ranging from studios to large penthouses. Many are cooled by fan coil units or ducted units hidden above the hallway, kitchen or bathroom ceiling, often fed by a building chilled water system. Some units use split systems with no ducts at all. The first thing to establish is which type you have, because that decides whether duct work applies.",
      "## Duct issues to watch in the Marina",
      "Humidity makes condensation the fault to check first. Look for rings on gypsum near the unit, drips at slot diffusers and a musty smell after the flat has been closed. Owners who let apartments between tenancies often find stale air at handover. Balcony doors left open while the AC runs add moisture and dust to the return path, so check filters more often in those months.",
      "## Access and planning",
      "Towers usually control contractor entry. Expect to arrange a gate pass or work permit, a service lift slot and parking. Ask your building management what documents they need before you book, and send us the tower name so timing can be planned around their hours.",
      "## How to prepare for a visit in Dubai Marina",
      "If your flat sits on a high floor with full height glazing, note which rooms take afternoon sun. A warm living room there can be a matter of heat gain as much as airflow, and an inspection should separate the two. Before the visit, find out whether your building bills chilled water by meter, since a long running unit that struggles will show in that bill. Keep the previous tenant's or owner's service papers if you have them. Photograph every diffuser, including narrow slots beside curtains, which are easy to miss. If the unit is above a bathroom, clear the vanity and floor below the access panel. For serviced or short let units, leave a clear note of check-in and check-out times so the system can be run and tested without guests present."
    ],
    "faq": [
      {
        "q": "Can duct work be done in a high-rise apartment?",
        "a": "Yes. The work is inside your unit and ceiling. Building approval and lift booking are the main things to arrange in advance."
      },
      {
        "q": "Who is responsible for ducts in a rented Marina flat?",
        "a": "It depends on the tenancy contract. Send the inspection photos to your landlord before approving repairs."
      }
    ]
  },
  "jvc": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Apartment blocks commonly use ducted split or fan coil units above corridor ceilings. Townhouses usually spread cooling over two or three floors with more than one unit and longer branches to upper bedrooms. Newer handovers may still contain dust and offcuts from fit-out inside ducts.",
      "## Duct issues to watch in JVC",
      "With construction nearby, fine dust reaching return openings is a realistic concern, so filters deserve frequent attention. In townhouses, a top floor room that stays warm often points to a long or poorly supported flexible branch, a closed damper or heat from the roof space. In newly handed over flats, check for gypsum dust before assuming the system is clean.",
      "## Access and planning",
      "Townhouse work needs access to ceilings on each floor and sometimes the roof area. Apartment blocks may ask for a permit or notice to security. Sharing your cluster and building name helps us find you and plan parking.",
      "## How to prepare for a visit in Jumeirah Village Circle",
      "Townhouse owners in JVC can help by timing the problem. Compare the ground floor and top floor in early afternoon and again at night, with internal doors in the same position both times. If only the afternoon reading is poor, roof heat and insulation move up the list. If it is poor all day, look at the branch, damper and fan. In apartment blocks, ask neighbours or management whether others on your floor report drips, because a shared cause such as building water temperature changes what needs doing. Note the handover date of your unit and any snag list you submitted. When construction is active beside your cluster, change or wash filters on a shorter cycle and keep the fresh air side of the home closed during dusty hours."
    ],
    "faq": [
      {
        "q": "I have just received keys to a new JVC apartment. Should the ducts be checked?",
        "a": "A short inspection at handover is sensible. It shows whether construction dust or debris was left inside and gives you photos for the developer if needed."
      },
      {
        "q": "Why is my upstairs room warmer than the rest?",
        "a": "It may be the branch duct, damper, insulation or unit capacity. An inspection narrows it down before any work is agreed."
      }
    ]
  },
  "jlt": {
    "kind": "office",
    "body": [
      "## Homes and buildings here",
      "Residential units are mostly apartments with fan coil or ducted units. Office suites often have several fan coil units above a suspended tile ceiling, with flexible branches feeding diffusers in open areas and meeting rooms. Shell and core offices may have ductwork added by each tenant.",
      "## Duct issues to watch in JLT",
      "Office refits are the usual trigger. New partitions can leave a room with supply air but no return, or cut off a diffuser altogether. Dust from the fit-out may settle in ducts that stayed open. Staff complaints about stuffy meeting rooms or cold desks are worth logging by zone, since they often lead straight to a damper or a moved wall.",
      "## Access and planning",
      "Work in offices is usually planned for evenings or weekends. Building management may require a permit, insurance papers and a worker list. Tell us your cluster, tower and floor, and any limits on noisy work.",
      "## How to prepare for a visit in Jumeirah Lake Towers",
      "Facility managers in JLT should keep a simple plan of the floor showing each fan coil unit and the diffusers it feeds. After a few refits this is often the only reliable record. Mark rooms added after the original fit-out, and note which have a ceiling return and which rely on a door gap. Residents in the same clusters can do a smaller version: list each grille, its room and any stain or noise. Before contractors arrive, confirm with building management whether chilled water or fire system isolations need notice, and whether dust sheets and smoke detector covers require a permit. Never cover a detector without that approval. Ask for before and after photos labelled by zone so the file is useful at the next renewal or handback."
    ],
    "faq": [
      {
        "q": "Can you work after office hours?",
        "a": "We are open 24 hours, so evening and night slots can be requested. Building access rules still apply."
      },
      {
        "q": "We are moving out. Is duct work part of reinstatement?",
        "a": "Check your lease and the landlord's reinstatement list. An inspection with photos helps record the condition at handback."
      }
    ]
  },
  "business-bay": {
    "kind": "office",
    "body": [
      "## Homes and buildings here",
      "Offices here range from small fitted suites to whole floors. Ceilings may carry many fan coil units with separate duct runs. Residential apartments usually have one or a few concealed units. Food outlets have kitchen extract systems, which are a separate specialist service and not part of AC duct work.",
      "## Duct issues to watch in Business Bay",
      "Dense layouts and frequent refits make airflow balance a common complaint. Watch for server or printer rooms that overheat, diffusers blocked by new joinery and dust marks spreading around outlets. Towers near construction can load filters quickly. A planned check of dampers, joints and insulation costs less disruption than an urgent call during a busy week.",
      "## Access and planning",
      "Most commercial towers need approval before contractors enter, and loading bay times may be fixed. Ask for the permit form early. Sharing floor plans and unit locations shortens the visit.",
      "## How to prepare for a visit in Business Bay",
      "A useful first step for a Business Bay office is a one week comfort log. Ask staff to record the seat, the time and whether they felt hot, cold or stuffy. Set it beside the meeting room calendar, because a full room changes conditions quickly. Check that nobody has taped card over a diffuser or stacked boxes against a return grille. If a room was converted into a server or print area, tell the technician its equipment load. For clinics and salons at street level, mention treatment hours and any products that give off fumes, so duct faults are not confused with sources inside the room. Agree who signs the permit and who receives the written finding, to avoid a second visit for paperwork."
    ],
    "faq": [
      {
        "q": "Do you clean restaurant kitchen exhaust ducts?",
        "a": "No. This website covers air conditioning ducts. Kitchen exhaust needs its own specialist."
      },
      {
        "q": "How can we limit disruption?",
        "a": "Split the work into zones, start after closing time and name one staff member to give access and approve findings."
      }
    ]
  },
  "downtown-dubai": {
    "kind": "tower",
    "body": [
      "## Homes and buildings here",
      "Apartments typically have concealed fan coil units with linear slot diffusers set into detailed gypsum ceilings. Larger homes may have several units zoned by room. Because the equipment is hidden, faults can develop unnoticed until a stain or smell appears.",
      "## Duct issues to watch Downtown",
      "Look closely at slot diffusers for dark lines and drips. Short, sharp bends in tight ceiling voids can cause whistling. In units used as holiday lets, frequent guests and long periods with doors open to balconies affect both filters and humidity. A check between busy seasons helps avoid a complaint during a stay.",
      "## Access and planning",
      "Expect strict contractor procedures, including permits, security checks and set working hours. Lifts and floors must be protected. Where a new access panel is needed, agree its position and finish in writing so it matches the ceiling.",
      "## How to prepare for a visit in Downtown Dubai",
      "Owners of Downtown apartments often live abroad, so it helps to name one local person who holds keys and can approve findings. Ask that person to run the AC for a few hours before the visit and to walk each room looking at ceiling edges, slot diffusers and the inside of wardrobes that back onto duct boxes. Note whistling and at which fan speed it starts. Keep the interior designer's ceiling drawing if there is one, since it shows where panels and runs were planned. Where stone floors and fine joinery are in place, ask how they will be covered and who records their condition beforehand. After the visit, request labelled photos of each unit so that changes can be compared at the next check."
    ],
    "faq": [
      {
        "q": "Will the decorative ceiling be damaged?",
        "a": "Existing grilles and panels are used where possible. Any new opening is discussed with you first."
      },
      {
        "q": "Can you help a holiday home operator?",
        "a": "Yes. Send the unit list and guest calendar so inspections can be placed between stays."
      }
    ]
  },
  "palm-jumeirah": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Villas often have several AC units serving different floors and wings, with long duct runs and many outlets. Some have been extensively renovated, leaving a mix of old and new ductwork. Apartments usually have concealed fan coil units.",
      "## Duct issues to watch on the Palm",
      "Condensation and corrosion deserve attention. Check ceilings below roof runs, rooms facing the sea with large glazing and any outlet showing rust spots. After a renovation, confirm that no branch was left disconnected above a new ceiling. In seasonal homes, a closed house can develop stale odours, so inspect on return.",
      "## Access and planning",
      "Gate and community permissions are commonly needed, and parking for equipment should be planned. A villa with many units may be scheduled over more than one visit. Send us a list of rooms and unit positions if you have it.",
      "## How to prepare for a visit in Palm Jumeirah",
      "Before a visit to a Palm villa, walk each wing and note which thermostat controls which rooms, because labels are often missing after renovations. Look at grilles on the sea side and compare them with those facing the road. Check the ceiling under the roof terrace and around the pool side rooms, where doors are opened most. If the house stands empty for part of the year, decide whether the AC stays on a low setting and who checks for damp and blocked drains. In trunk apartments, ask management about chilled water and contractor rules. Tell us about marble or timber finishes so protection can be brought, and confirm where a vehicle can wait while equipment is unloaded."
    ],
    "faq": [
      {
        "q": "How long does a large villa take?",
        "a": "It depends on the number of units and outlets. An inspection gives a realistic plan."
      },
      {
        "q": "Is rust on a grille a duct problem?",
        "a": "It can point to moisture. The grille, boot and insulation should be checked together."
      }
    ]
  },
  "arabian-ranches": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Villas and townhouses usually have ducted systems with units in ceiling voids or roof spaces and branches running across two floors. Extensions, enclosed patios and converted rooms are common changes that the original ducts were not designed for.",
      "## Duct issues to watch in the Ranches",
      "Blown dust from open ground can load filters and fresh air openings. Older flexible ducts may sag, split or lose their outer jacket in hot roof spaces. A new room that never cools may be taking air from a system with no spare capacity. Pets and garden doors add hair and grit to return paths.",
      "## Access and planning",
      "Roof space work is best planned for cooler hours. Clear access to hatches and tell us about loft boards, stored items or solar equipment. Community access rules may require advance notice to security.",
      "## How to prepare for a visit in Arabian Ranches",
      "In the Ranches, the age of each AC unit and the age of its ducts may be very different. Write down when units were last replaced and whether the installer changed any duct at the same time. Go through the house and mark rooms created from patios, garages or double height space. Check the garden side doors and pet flaps, since open gaps pull warm dusty air in and make the system look weaker than it is. Before anyone enters the roof space, say where walkable boards are and where only joists exist. Ask for photos of flexible duct supports, outer jackets and plenum seals. These show at a glance whether the work needed is small repair or staged replacement over a cooler season."
    ],
    "faq": [
      {
        "q": "Can ducts be added to an enclosed patio?",
        "a": "Possibly. The unit capacity, route and return air need checking first."
      },
      {
        "q": "Do older villas need new ductwork?",
        "a": "Not automatically. Inspect first and replace only the sections that are failing."
      }
    ]
  },
  "al-barsha": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Older apartment blocks may use window or split units with no ducts, while others have central or fan coil systems. Many villas have ducted package or split units that have been replaced over the years while the original ducts stayed in place.",
      "## Duct issues to watch in Al Barsha",
      "Where a new unit was connected to old ducts, check the joints at the plenum and whether duct size still suits the fan. Ageing insulation is a frequent source of ceiling stains. Ground floor shops see heavy door traffic, so dust enters quickly and filters need regular care.",
      "## Access and planning",
      "Villas are usually simple to access, though parking on narrow streets may need planning. Apartment buildings may ask for notice to the watchman or management. Tell us the building age if you know it, and whether the unit was recently replaced.",
      "## How to prepare for a visit in Al Barsha",
      "For an Al Barsha villa that has had several owners or tenants, start with what is known: unit brand and age, last service date and any ceiling work. Open each accessible hatch and look for old, disconnected duct left above the ceiling, which is a sign of past changes. Compare the newest looking unit with the rooms that still complain. For shops near the main roads, check the filter after two weeks of normal trade to learn how quickly it loads, then set the cleaning cycle from that. In shared staff housing, one named person should report faults and control access to rooms. Mention if the property is rented, so the written finding can be addressed to both tenant and owner."
    ],
    "faq": [
      {
        "q": "My unit is new but dust still comes from the vents. Why?",
        "a": "The ducts may be old, or there may be a leak pulling dust from the ceiling void. An inspection will show which."
      },
      {
        "q": "Do you work on split units?",
        "a": "Split units without ducts need unit servicing, which our main AC website covers."
      }
    ]
  },
  "deira": {
    "kind": "office",
    "body": [
      "## Homes and buildings here",
      "Buildings are a mix of older low and mid-rise blocks and newer towers. Cooling ranges from window and split units to ducted systems serving shops, showrooms and hotel corridors. Many premises have been divided or combined as traders changed.",
      "## Duct issues to watch in Deira",
      "Busy streets and open shop fronts carry dust indoors all day. Stock and packaging shed fibres that end up in return air. Changes to shop partitions can leave outlets feeding a storeroom while the sales floor struggles. In older buildings, inspect insulation and joints carefully before brushing.",
      "## Access and planning",
      "Parking and unloading are the main constraints, so early morning or late night slots often work best. Trading hours matter to shop owners. Send us a location pin, the floor number and whether there is a lift.",
      "## How to prepare for a visit in Deira and Naif",
      "Traders in Deira can prepare by clearing the area under each access panel and moving light stock away from grilles. Tell us if goods are sensitive to dust, such as textiles, perfume or electronics, so covering is planned. Check whether your shop shares a unit or duct with a neighbour, which can happen where premises have been split, and arrange their permission in advance. Hotel operators should list the rooms with complaints and keep them vacant during the visit. Note the market days and delivery hours when the street is hardest to reach. If there is a mezzanine, mention its height and whether it was added after the AC was installed, because airflow above and below it often differs."
    ],
    "faq": [
      {
        "q": "Can a shop be done without closing?",
        "a": "Often it can be planned after closing time or in sections."
      },
      {
        "q": "Are you based nearby?",
        "a": "Our base is in Naif, Deira. Message us to agree a time."
      }
    ]
  },
  "bur-dubai": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Much of the housing is in older mid-rise buildings, some with central or ducted cooling and many with split or window units. Commercial ground floors frequently have their own ducted units with grilles above shop counters and waiting areas.",
      "## Duct issues to watch in Bur Dubai",
      "Older duct joints and tired insulation are worth checking where stains or drips appear. Clinics and salons need clear airflow in small treatment rooms, which partitions can disrupt. Cooking odours in compact flats can be drawn into return openings and seem to come from the ducts.",
      "## Access and planning",
      "Narrow streets and limited parking affect timing. Some buildings have no service lift, so tell us the floor. Businesses should note their quiet hours so work can be placed around customers.",
      "## How to prepare for a visit in Bur Dubai",
      "Families in older Bur Dubai flats should first confirm what they own: a ducted unit, a split or a window type. Take one photo of each indoor unit or grille. Where cooking smells travel to bedrooms, run the kitchen extractor and notice whether the smell still arrives through the AC, then tell us the result. For clinics, list rooms where doors stay closed for privacy, since these need a clear return path. Retailers should note any false ceiling replaced during a shop refit. Ask your landlord whether the building has its own maintenance contractor and what that contract covers, so you do not pay for work already included. Keep the message thread with photos as your record of when a problem began."
    ],
    "faq": [
      {
        "q": "Do you handle small clinics?",
        "a": "Yes, for AC ductwork. Tell us any hygiene rules the premises must follow."
      },
      {
        "q": "My building is old. Is cleaning safe for the ducts?",
        "a": "The ducts are inspected first and tools are chosen to suit their condition. Fragile sections may need repair before cleaning."
      }
    ]
  },
  "al-karama": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Many flats use split units, which have no ducts. Some buildings and most larger shops or offices have ducted or central units. Confirming the system type from a photo saves an unnecessary visit.",
      "## Duct issues to watch in Karama",
      "Where ducts exist, long years of use mean filters, joints and grille seals deserve a look. Restaurants and busy shops push more grease vapour, dust and lint toward return paths than homes do. A smell at start-up may be a drain tray before it is a duct.",
      "## Access and planning",
      "Street parking can be tight, particularly in the evenings. Older ceilings may have few access panels, and adding one should be agreed in advance. Send a photo of your vents and unit location with your message.",
      "## How to prepare for a visit in Al Karama",
      "In Karama, the quickest way to avoid a wasted visit is a photo of the indoor unit and the outlets. If it is a wall mounted split, a duct service will not help, and unit cleaning is the right request. If you find ceiling grilles, note how many and whether one unit serves them all. Long term tenants should record earlier repairs and any stains that were painted over. Restaurants must keep AC ducts and kitchen extract separate in the request, since each needs different work. Check that the drain outlet is not dripping outside or into a bathroom in an unusual way. Tell us your preferred time, the floor and whether visitor parking is possible, so the visit can be planned realistically."
    ],
    "faq": [
      {
        "q": "I only have split ACs. Do I need duct cleaning?",
        "a": "No. Split units need unit cleaning and servicing instead."
      },
      {
        "q": "How do I know if my flat is ducted?",
        "a": "Ceiling or high wall grilles fed from a hidden unit usually mean ducts. Send us a photo if unsure."
      }
    ]
  },
  "al-nahda": {
    "kind": "tower",
    "body": [
      "## Homes and buildings here",
      "Apartments commonly have central or fan coil arrangements with a unit above the entrance or bathroom ceiling and short ducts to living room and bedrooms. Some blocks use split units instead.",
      "## Duct issues to watch in Al Nahda",
      "Full households mean more fabric fibre and dust in the return air. Check filters often. Where the return is the open ceiling void, gaps and bathroom moisture can be drawn into the unit. Water marks in the hallway often start with a drain line, so ask for that to be checked together with insulation.",
      "## Access and planning",
      "Traffic and parking are busiest at school and office times, so mid-morning or late evening visits can be easier. Mention whether your building is on the Dubai side and whether management needs notice.",
      "## How to prepare for a visit in Al Nahda",
      "In Al Nahda towers, bathroom ceiling units are common, so ask your household to avoid showers just before the visit to keep the panel area dry and accessible. Note whether the exhaust fan works, because steam that lingers can be drawn toward the unit. Move toiletries and towels away from the opening. If several rooms share one short system, record which is weakest with doors closed and with doors open. Parents can note any change in dust on cots and study desks after filter cleaning. Ask the building watchman about lift use for ladders. If you rent, send the written finding to your landlord promptly and keep a copy with the date, which helps if the fault returns."
    ],
    "faq": [
      {
        "q": "Can children stay at home during the work?",
        "a": "They should be kept away from the work area and ladders. Anyone sensitive to dust should stay in another room or out."
      },
      {
        "q": "Does a chilled water building still need duct checks?",
        "a": "The ducts inside your flat still collect dust and can leak, whatever supplies the cooling."
      }
    ]
  },
  "al-qusais": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Residential blocks use a mix of split and ducted systems. Commercial and industrial premises often have larger ducted units serving offices attached to a warehouse or workshop.",
      "## Duct issues to watch in Al Qusais",
      "Workshop dust and vehicle movement can reach office return openings. Keep doors to work areas closed where possible and check filters often. Long exposed or roof mounted duct runs on commercial units need their insulation and weatherproofing checked, since sun and heat wear the outer layer.",
      "## Access and planning",
      "For industrial units, share any safety induction, permit or protective equipment rules. Roof access should be safe and arranged in advance. Residential visits usually need only an address pin and a contact at the gate.",
      "## How to prepare for a visit in Al Qusais",
      "Companies in Al Qusais should list which duct runs serve offices and which serve workshops or storage. Mixing air between these areas is undesirable, so tell us if you notice workshop smells at office grilles. Check roof runs from a safe place for damaged covering, sagging supports or water standing on top. Schedule the visit when forklifts and loading are quiet. Name the safety officer or supervisor who can issue permits. For residential blocks, note the system type first, since split units are common. Keep records of filter changes by unit number. These records show which areas load fastest and let cleaning be targeted where it is needed, without paying to treat the whole premises on one date."
    ],
    "faq": [
      {
        "q": "Do you work on warehouse offices?",
        "a": "Yes, on their AC ductwork. Send photos of the units and duct runs."
      },
      {
        "q": "Can exposed roof ducts be repaired?",
        "a": "Often yes. The condition of the metal, insulation and outer covering decides whether to repair or replace."
      }
    ]
  },
  "mirdif": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Villas commonly have ducted units above first floor ceilings or on the roof. Many have been extended with majlis rooms, maids' rooms or enclosed spaces that add load to the system.",
      "## Duct issues to watch in Mirdif",
      "Extensions fed by a tapped branch are a common cause of weak air elsewhere. Roof ducts age under strong sun, so inspect covering and joints. Homes with pets and large families load filters quickly. If someone notices more dust during windy periods, check fresh air openings and door seals too.",
      "## Access and planning",
      "Villa access is usually straightforward. Tell us about roof ladders or locked hatches. Visits outside school run hours make parking and household routines easier.",
      "## How to prepare for a visit in Mirdif",
      "Mirdif households can prepare by sketching the villa and writing the unit that serves each room. Mark extensions and the year they were added if known. Run all units for an hour and feel each outlet with your hand, noting clear differences. Look at the ceiling around first floor units after a humid night. If the roof has water tanks, solar panels or stored furniture, check that there is a safe path to the ducts. Keep children and pets in another part of the house while ladders are up. Say whether anyone works nights and needs a quiet bedroom, so noisy stages can be ordered around sleep. A short list of priorities helps if work must be split."
    ],
    "faq": [
      {
        "q": "One wing of my villa is warm. Where do you start?",
        "a": "With the filter and unit for that wing, then its branches, dampers and joints."
      },
      {
        "q": "Can you inspect before summer?",
        "a": "Yes. Booking ahead of the hottest months gives more choice of times."
      }
    ]
  },
  "dubai-silicon-oasis": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Apartments generally have concealed units with short duct runs. The villa clusters have multi-floor ducted systems. Offices in business buildings often have suspended ceilings with several fan coil units.",
      "## Duct issues to watch in Silicon Oasis",
      "Open desert edges mean dust can be noticeable, so filters and seals matter. In small offices, extra computers and people can make a once comfortable room feel stuffy, which is a load and airflow question more than a cleaning one. Check diffusers that were moved during layout changes.",
      "## Access and planning",
      "Buildings and villa gates may require notice. Offices should say whether IT areas need covering or cannot lose cooling during the visit, so the work can be ordered around them.",
      "## How to prepare for a visit in Dubai Silicon Oasis",
      "In Silicon Oasis offices, count people and computers in each room and compare that with how the space was first planned. An overcrowded room may need more supply air than the branch can carry. Note which areas must stay cooled, such as a small server cupboard, and whether they have their own unit. Residents in villa clusters can check upstairs study rooms used for home working, where equipment adds heat through the day. Ask community management about contractor registration and timing. Keep the fit-out drawing handy. If your building has a central control system, tell us who can switch units on for testing, because a visit outside programmed hours may otherwise find the system off."
    ],
    "faq": [
      {
        "q": "Can server rooms stay cooled during the work?",
        "a": "Tell us in advance. The work order can be planned so critical areas are handled with care or separately."
      },
      {
        "q": "Are villa clusters priced differently from apartments?",
        "a": "Price follows units, outlets and access, so villas usually involve more work."
      }
    ]
  },
  "international-city": {
    "kind": "tower",
    "body": [
      "## Homes and buildings here",
      "Many studios and one bedroom flats use split or window units, which have no ducts. Some buildings, shops and later developments nearby have ducted units. Always confirm the system before booking duct work.",
      "## Duct issues to watch in International City",
      "Compact homes with cooking close to the living area can send odours and residue into return openings where ducts exist. Ground floor shops take in street dust. Check ceiling stains early, because water may involve drainage or plumbing as much as ducting.",
      "## Access and planning",
      "Cluster names and building numbers help the team find you. Parking is busy in the evenings. Send a photo of your AC and vents on WhatsApp first so we can say whether a duct visit is needed at all.",
      "## How to prepare for a visit in International City",
      "Before asking for duct work in International City, stand under each cooling outlet and see whether it is the unit itself or a grille fed from a hidden one. That single check saves most confusion. Shop owners should look above any display ceiling for flexible ducts and note stains on tiles. Where the flat is small, move bedding and food away from the unit area and open a clear standing space for a ladder. Tell us the cluster name exactly as written on the building, since several look alike. If drainage in your block has had problems, mention it, because water on a ceiling is not always condensation. Send one short message with photos, location and time preference."
    ],
    "faq": [
      {
        "q": "Is duct cleaning needed for a studio?",
        "a": "Only if the studio has ducts. A split unit needs servicing instead."
      },
      {
        "q": "Which cluster details should I send?",
        "a": "Cluster name, building number, floor and flat number."
      }
    ]
  },
  "discovery-gardens": {
    "kind": "tower",
    "body": [
      "## Homes and buildings here",
      "Homes are mainly studios and one bedroom apartments. Cooling arrangements in many blocks involve a unit above the ceiling with short ducts, though owners should confirm their own flat.",
      "## Duct issues to watch here",
      "Short systems are quick to inspect. Look for stains beside the unit panel, dust lines at grilles and a smell when the system starts after being off. Buildings of the same style can share faults, but each flat still needs its own look, because maintenance history differs.",
      "## Access and planning",
      "Security may require a permit or prior notice. Give the street and building number. A small flat visit can often fit a morning or evening slot.",
      "## How to prepare for a visit in Discovery Gardens",
      "Discovery Gardens residents can compare notes with a neighbour in the same building style: where the access panel is and how the unit is arranged. It helps to know before the visit, but your own inspection still matters. Check the panel opens freely and was not painted shut. Run the system from cold and notice any smell in the first minutes. Look at bathroom ceiling edges for soft or bubbled paint. For furnished rentals, ask when the filter was last cleaned and keep that date. Arrange visitor access with security and say where to leave a vehicle. If the flat has been empty, run water through nearby drains and ventilate briefly, so stale smells from plumbing are not blamed on the ducts."
    ],
    "faq": [
      {
        "q": "Can two neighbouring flats be booked together?",
        "a": "Yes. Send both flat numbers so the visits are planned back to back."
      },
      {
        "q": "Where is the unit usually located?",
        "a": "Often above the entrance or bathroom ceiling behind an access panel."
      }
    ]
  },
  "al-furjan": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Townhouses and villas typically use ducted units serving several floors. Apartment buildings have concealed units with slot or square diffusers. Much of the stock is fairly recent, and construction continues around the edges.",
      "## Duct issues to watch in Al Furjan",
      "In newer homes the typical questions are leftover building dust, joints that were never sealed well and rooms that were not balanced at handover. Keep a note of weak rooms during the first summer. Nearby works add outdoor dust, so look at filters often.",
      "## Access and planning",
      "Gated clusters may need visitor registration. If your property is still in a warranty period, ask the developer before opening or altering ducts so cover is not affected.",
      "## How to prepare for a visit in Al Furjan",
      "Al Furjan owners in the first years after handover should keep a dated folder: handover snag list, warranty letter, unit service visits and photos of any ceiling mark. Walk the rooms during the first hot month and note which stay warm. Ask the developer or community team which works require approval. Townhouse residents can check whether the stair area is pulling cool air upward or downward, which can make one floor feel weak without a duct fault. Where nearby plots are under construction, look at the outdoor side of fresh air openings for heavy dust. Before any paid work, confirm in writing that it will not affect warranty cover, and share the reply with the technician on arrival."
    ],
    "faq": [
      {
        "q": "My home is under developer warranty. What should I do?",
        "a": "Report faults to the developer in writing. An inspection with photos can support the report."
      },
      {
        "q": "Can rooms be balanced after handover?",
        "a": "Often yes, where dampers exist and the design allows it."
      }
    ]
  },
  "jumeirah": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Villas vary widely in age, from older single storey homes to newly built houses. Many commercial premises are converted villas where ducts serve rooms used very differently from their original purpose.",
      "## Duct issues to watch in Jumeirah",
      "Sea humidity makes insulation and drains important. Converted villa businesses often add partitions that upset airflow. Older ducts may have brittle flexible sections. Look for stains, rust spots at grilles and smells in rooms that stay closed.",
      "## Access and planning",
      "Note opening hours for businesses and any landlord approval needed. Roof units need safe access. Provide a location pin because villa numbering can be hard to follow.",
      "## How to prepare for a visit in Jumeirah",
      "Businesses in converted Jumeirah villas should map today's rooms against the old layout, if a drawing exists. A former bedroom now used as a salon or waiting area may hold many more people than planned. Note rooms where staff open windows for comfort, since that adds humid sea air and affects insulation. Homeowners should look at outlets in guest rooms that stay shut for weeks. Check for white or green deposits near drain pipes and rust on grille screws. Tell us whether the landlord must approve new openings. Plan the visit outside client hours and protect salon or clinic equipment. After the work, run the system with doors closed and record any remaining smell by room and time."
    ],
    "faq": [
      {
        "q": "Our clinic is in a converted villa. Can ducts be changed?",
        "a": "Often yes, after checking unit capacity, ceiling space and any approvals."
      },
      {
        "q": "Is humidity a reason to sanitise?",
        "a": "No. Fix the moisture source and insulation first."
      }
    ]
  },
  "umm-suqeim": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Homes are mostly detached villas with several ducted or split systems. Renovation and rebuilding are frequent, so ductwork of different ages can sit side by side.",
      "## Duct issues to watch in Umm Suqeim",
      "Check joints where old ducts meet new units. Coastal moisture can cause sweating on poorly insulated runs, especially near bathrooms and roof slabs. During neighbouring construction, keep doors closed and watch filter loading.",
      "## Access and planning",
      "Large homes benefit from a room list and unit map. Agree where ladders and equipment can go and which rooms must not be entered. Domestic staff should know the appointment time.",
      "## How to prepare for a visit in Umm Suqeim",
      "Large Umm Suqeim homes often have staff quarters, a majlis and family wings on different systems. List them separately and rank them by need, so the most used rooms come first. Where a neighbouring plot is being rebuilt, note the days when dust is worst and check filters after those periods. Look at the ceiling below any roof pool or terrace, and rule out waterproofing faults before blaming condensation. Ask your contractor, if renovating, to cap open duct ends and keep the units off during sanding. Keep the drawing of new ductwork before ceilings are closed. On the day, make sure gates, roof access and electrical panels can be reached by the person accompanying the team."
    ],
    "faq": [
      {
        "q": "Can you inspect during a renovation?",
        "a": "Yes, and it is a good moment, because ceilings are open. Protect duct openings while works continue."
      },
      {
        "q": "Do you replace whole systems of ducts?",
        "a": "Sections or whole runs can be replaced where inspection shows the need."
      }
    ]
  },
  "dubai-hills-estate": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Homes are new by Dubai standards, with concealed ducted units and clean ceiling designs using linear diffusers. Many owners fit out or modify interiors soon after handover.",
      "## Duct issues to watch in Dubai Hills",
      "Fit-out is the main risk: sanding dust entering ducts, diffusers moved for lighting and access panels covered by joinery. Check that every panel remains reachable. Compare room temperatures in the first hot season and report weak rooms while warranties may apply.",
      "## Access and planning",
      "Developer and community rules may require approval for alterations. Protect finished floors and book permits early. Tell us if interior works are still in progress.",
      "## How to prepare for a visit in Dubai Hills Estate",
      "Dubai Hills residents fitting out a new home can save later trouble by walking the ceiling plan with the designer and marking every unit, panel and return. Ask that no joinery, false beam or light cove blocks a panel. Photograph ducts before the ceiling is closed. If you have already moved in, check that furniture and curtains are not covering linear outlets, and compare rooms facing the park with those facing the road at the same hour. Keep developer defect references together. Ask community management about working hours and lift protection in apartment buildings. Tell us the fit-out contractor's completion date, because recent sanding or cutting changes what the technician should look for inside the runs."
    ],
    "faq": [
      {
        "q": "Should ducts be cleaned after fit-out?",
        "a": "Inspect them. Clean if dust or debris entered, especially if the AC ran during works."
      },
      {
        "q": "Can a designer's new ceiling layout move vents?",
        "a": "Often yes, if airflow and return paths are planned before the ceiling closes."
      }
    ]
  },
  "the-springs": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Two storey homes usually have ducted units in the upper ceiling or roof, feeding both floors. Many owners have knocked through walls, extended living rooms or enclosed gardens.",
      "## Duct issues to watch in the Springs",
      "Years of service mean flexible ducts and grille seals should be checked. Extensions may be starved of air or may starve others. Open plan changes can leave the return in the wrong place. Upstairs rooms under the roof often reveal insulation weaknesses first.",
      "## Access and planning",
      "Community rules may apply to external works. Clear the hatch area and move stored items. Plan roof work away from the hottest hours.",
      "## How to prepare for a visit in The Springs",
      "Before a visit in the Springs, note your villa type and any wall removed or room added, with rough dates. Compare the room above the garage or at the roof corner with a central bedroom, as exposed rooms show weaknesses first. Check the lakeside or garden doors seal properly. Open the hatch only if it is safe, and do not walk in the roof space yourself. Say whether items are stored there. Ask neighbours with the same layout where their unit sits, if that helps you find yours. Keep last year's service notes and mention any repeat drip. A clear record lets the technician decide whether a local seal, new flexible branch or wider rework is the sensible next step."
    ],
    "faq": [
      {
        "q": "We extended the living room. Why is it warm?",
        "a": "The added area may exceed what the duct or unit can serve. Load and airflow should be checked."
      },
      {
        "q": "Are roof ducts inspected too?",
        "a": "Yes, where safe access is available."
      }
    ]
  },
  "the-meadows": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Bigger homes mean multiple units, long branches and many outlets. Double height areas are harder to cool evenly and need well planned supply and return.",
      "## Duct issues to watch in the Meadows",
      "Check long runs for sagging and poor support, and large glazed rooms for adequate supply. Mature gardens bring pollen, leaves and insects near openings, so screens matter. Note which unit serves which room to speed up diagnosis.",
      "## Access and planning",
      "A full home may need more than one visit. Decide which zones matter most. High ceilings may need taller ladders or platforms, so send photos in advance.",
      "## How to prepare for a visit in The Meadows",
      "Meadows villas reward preparation. Make a table with each unit, the rooms it serves, its age and the latest complaint. Measure or estimate the ceiling height of double volume spaces and send photos from floor level showing the outlets. Note large sliding doors that are often open. Check rooms furthest from each unit first. If the garden has been recently trimmed or works have raised dust, look at outdoor units and openings as well. Agree which family rooms can be out of use and for how long. For a staged job, ask for a written order of work so that each visit finishes a whole zone and leaves it tested, closed up and ready to use that evening."
    ],
    "faq": [
      {
        "q": "Can the work be done zone by zone?",
        "a": "Yes. Units can be inspected and treated separately."
      },
      {
        "q": "Why is the double height room uneven?",
        "a": "Air may be short circuiting to the return or throwing poorly. Diffuser type and placement should be reviewed."
      }
    ]
  },
  "dubai-sports-city": {
    "kind": "tower",
    "body": [
      "## Homes and buildings here",
      "Apartments mostly use concealed units with short duct runs. Villa clusters have multi-floor ducted systems. Active households often bring sand and fibres indoors from training and outdoor play.",
      "## Duct issues to watch in Sports City",
      "Fine dust from open plots and nearby works can load filters. Check for gaps around return boxes, which pull in ceiling dust. In gyms and studios, high occupancy raises humidity and makes condensation and odour more likely.",
      "## Access and planning",
      "Towers may need a permit and lift booking. Fitness businesses should choose off peak hours. Send the building name and a photo of the grilles.",
      "## How to prepare for a visit in Dubai Sports City",
      "In Sports City, households that train daily often bring fine sand on shoes and kit, so a mat and a set place for gear near the entrance reduce what reaches the return. Gym and studio managers should record class sizes and the times when mirrors fog or odour builds, as this points to ventilation and humidity rather than dirt alone. Check that fans and dehumidifying settings are used as intended. Apartment owners should confirm the access panel position and clear it. Ask building management whether contractors may work during event days nearby, when parking is harder. Send unit labels if the building uses them. After the visit, keep the photos and repeat the same viewpoints in a few months."
    ],
    "faq": [
      {
        "q": "Do you work in gyms and studios?",
        "a": "Yes, on their AC ducts. Tell us class times so work can avoid them."
      },
      {
        "q": "Why does my flat get dusty so fast?",
        "a": "Outdoor dust, filter fit and return leaks are all possible. An inspection helps separate them."
      }
    ]
  },
  "motor-city": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Apartment blocks have concealed cooling units with ducts in hallway ceilings, while villas use larger multi-zone systems. Ground floor retail adds cafes, clinics and shops.",
      "## Duct issues to watch in Motor City",
      "Homes with pets are common, so hair and dander in the return path deserve attention. Buildings that have served many tenancies may have neglected filters and unsealed panels. Shops should watch for dust marks above counters and doors.",
      "## Access and planning",
      "Ask security about contractor hours. Keep pets in a closed room during the visit. Tell us if an earlier repair was carried out on the unit.",
      "## How to prepare for a visit in Motor City",
      "Motor City pet owners can note where the animal sleeps and whether that room has the return grille. Vacuum around returns and wash or replace filters before judging airflow, then note if the weak room improves. In Uptown apartments, check the ceiling above kitchen and hallway for marks. Villa owners in Green Community areas should look for leaves and debris near roof equipment from mature planting. Shops should list the hours of heaviest door traffic. Ask security about service entrance rules and where ladders may be carried. Mention allergies only as far as they affect which products may be used. Request that any sealant or cleaning product be named in the written note left after the work."
    ],
    "faq": [
      {
        "q": "Is pet hair a duct problem?",
        "a": "It mostly loads filters. If filters have been missing or loose, hair can reach the ducts."
      },
      {
        "q": "Can you come in the evening?",
        "a": "Request it when booking. Building rules decide what is allowed."
      }
    ]
  },
  "damac-hills": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Villas and townhouses have ducted systems across floors. Apartments have concealed units. Homes are relatively new, and development continues in parts of the wider area.",
      "## Duct issues to watch in DAMAC Hills",
      "Wind blown sand and construction dust make filter care and door seals important. In recently handed over homes, look for open joints, crushed flexible runs and unbalanced rooms. Keep photos for any warranty claim.",
      "## Access and planning",
      "Register the visit at the gate. Say whether the property is occupied, rented or empty, and who will give access. Empty homes should have power and cooling available for testing.",
      "## How to prepare for a visit in DAMAC Hills",
      "DAMAC Hills owners who live elsewhere should arrange for power and water to be active and for someone to open the gate. Ask the visitor to check doors to balconies and garden for gaps after windy days. List rooms by floor with any warm, noisy or dripping outlet. If tenants are moving in, plan the inspection a week or two ahead so that repairs can be approved. Where the developer still handles defects, send photos to them first and keep the reference number. During sandy weather, check filters sooner than usual and close outdoor openings. Record whether dust appears evenly across all rooms or mainly at one outlet, because a single dusty outlet points to a local branch."
    ],
    "faq": [
      {
        "q": "Can you inspect an empty villa before tenants move in?",
        "a": "Yes. Make sure electricity is connected so the system can be run."
      },
      {
        "q": "What should a landlord ask for?",
        "a": "Photos, a written finding and a note of repairs needed before handover."
      }
    ]
  },
  "town-square": {
    "kind": "mixed",
    "body": [
      "## Homes and buildings here",
      "Apartments use compact concealed units. Townhouses have ducted cooling to upper and lower floors. Many residents are first time owners in newly delivered homes.",
      "## Duct issues to watch in Town Square",
      "The open surroundings can bring dust indoors, especially during windy spells. Check filters early and often in the first year. Report weak rooms, drips or noise promptly while developer support may still apply.",
      "## Access and planning",
      "The community is further from the centre, so agree a time window in advance. Provide cluster and unit number and any gate procedure.",
      "## How to prepare for a visit in Town Square Dubai",
      "New Town Square owners can do a ten minute check each month: look at each grille, hold a tissue near it to compare airflow, open the access panel if it moves freely and note any damp. Write the date and what you saw. In townhouses, repeat upstairs and downstairs. Apartments facing open ground may need filter attention more often than those facing the courtyard. Ask other residents whether a similar fault has been reported to the developer, which can strengthen a claim. Because travel from central Dubai takes longer, send photos first so the team can bring suitable material and reduce the chance of a second trip. Say whether evening or weekend suits your household."
    ],
    "faq": [
      {
        "q": "Do you cover Town Square?",
        "a": "Yes. Send your location and preferred day on WhatsApp."
      },
      {
        "q": "What should a new owner check first?",
        "a": "Filters, airflow in each room, ceiling marks and whether access panels open properly."
      }
    ]
  },
  "jvt": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Villas and townhouses commonly use ducted units with branches over two floors. Owners often remodel kitchens, add rooms or enclose terraces.",
      "## Duct issues to watch in JVT",
      "Remodelling can disconnect or blank off outlets. Older handover homes may show sagging flexible duct and loose seals. New apartment construction nearby increases outdoor dust, so inspect filters during busy building phases.",
      "## Access and planning",
      "Give your district number and villa number. Plan access to roof or ceiling hatches and tell us of any recent kitchen or ceiling work.",
      "## How to prepare for a visit in Jumeirah Village Triangle",
      "JVT homeowners planning a kitchen or room change should ask where ducts run before any wall or ceiling is opened. A duct cut by another trade is easy to miss until summer. After works, stand under each outlet and confirm air arrives. Check that the joiner has not boxed in an access panel. For terraces turned into rooms, record size, glazing and orientation, which affect whether the existing unit can cope. Older handover villas should have flexible runs looked at for sagging. Keep a note of community approval if outdoor equipment is involved. Sharing a few photos of the roof or hatch area helps us judge access and bring the right ladder on the first visit."
    ],
    "faq": [
      {
        "q": "A vent stopped blowing after renovation. Why?",
        "a": "It may be disconnected, capped or damped. The branch should be traced."
      },
      {
        "q": "Can a new room be connected?",
        "a": "It depends on unit capacity and route. We check before quoting."
      }
    ]
  },
  "al-warqa": {
    "kind": "villa",
    "body": [
      "## Homes and buildings here",
      "Large family villas often run several AC units for long hours, with majlis areas used heavily on some days and little on others.",
      "## Duct issues to watch in Al Warqa",
      "Rooms used occasionally can develop stale smells. Heavy gatherings raise the load on majlis ducts. Desert dust calls for regular filter cleaning, and roof ducting should be checked for damaged covering.",
      "## Access and planning",
      "Agree visit times around family privacy and tell us if a female household member will receive the team or if certain areas are private. Provide a location pin.",
      "## How to prepare for a visit in Al Warqa",
      "Al Warqa families should decide which part of the house can be visited first and who will accompany the team. A majlis used mainly at weekends can be run for an hour beforehand to reveal stale smell or weak airflow that would otherwise appear only when guests arrive. Note carpets, curtains and incense use, which affect odour and filter loading without being duct faults. Check that roof access is unlocked and safe in the morning. If elderly relatives are at home, tell us which rooms they use so these stay cool while others are worked on. Keep a note of each unit's last service. Ask for findings in simple language with photos that the whole household can follow."
    ],
    "faq": [
      {
        "q": "Can the majlis be done separately?",
        "a": "Yes, if it has its own unit or branch."
      },
      {
        "q": "How often should a large villa be inspected?",
        "a": "A yearly check is a sensible starting point, adjusted to use and findings."
      }
    ]
  },
  "barsha-heights": {
    "kind": "office",
    "body": [
      "## Homes and buildings here",
      "Offices use fan coil or ducted units above tiled or gypsum ceilings. Hotel apartments and flats have compact concealed units used by a changing population.",
      "## Duct issues to watch in Barsha Heights",
      "Fast tenant turnover leaves ducts with an unknown history. Refits move walls and outlets. Road traffic dust can reach fresh air openings. Log complaints by zone and check dampers and returns before assuming the unit is too small.",
      "## Access and planning",
      "Parking is scarce, so give loading and visitor parking details. Offices can request night work. Hotel apartment operators should group vacant units on the same day.",
      "## How to prepare for a visit in Barsha Heights",
      "Operators of hotel apartments in Barsha Heights can add a two minute AC look to every check-out: grille marks, smell, drip and noise. Logged by room number, this shows which units need a technician before a guest complains. Office tenants should check what the lease says about ductwork and who owns changes made by an earlier occupier. Confirm loading bay hours and the latest time the building allows work. Staff should clear desks under access panels the evening before. If the floor has a central control, name who can override schedules for testing. Ask for unit numbers on every photo so that the facility team can match findings to the floor plan later."
    ],
    "faq": [
      {
        "q": "Can several vacant units be checked in one visit?",
        "a": "Yes. Send the unit list and access contact."
      },
      {
        "q": "Do you provide written findings for offices?",
        "a": "Ask for it when booking so the report suits your facility records."
      }
    ]
  }
};
