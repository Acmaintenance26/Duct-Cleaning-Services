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
      "## Towers along a three kilometre canal",
      "Dubai Marina was built around a man made canal of roughly three kilometres, and its homes are stacked into more than two hundred towers rather than spread across streets of houses. For duct work this means the job is nearly always inside one flat, behind a ceiling, with a building management team controlling who comes in. Two towers that look alike from the promenade can have quite different cooling: one may supply chilled water to fan coil units, another may have its own split ducted units on balconies or in service spaces. Ask your management office which it is. With chilled water, a leak above the ceiling may involve the building's pipework as well as your duct, so both sides need to agree who inspects what.",
      "## Winter windows and summer closure",
      "The Marina has a busy outdoor season from about November to February, when many residents leave balcony doors open in the evening. Waterfront air brings moisture, and road and construction dust can come in with it. When cooling starts again with doors closed, that moisture meets cold metal. If drips or smells appear mainly after open door evenings, note it, because it points towards humidity and insulation before anything else. In higher flats, strong wind can also push air through gaps around balcony doors and disturb how a small return path works.",
      "## Getting a technician to your door",
      "Visitor parking is tight at busy hours, and the tram and its traffic lights slow the internal loop. Morning appointments are usually easier than early evening ones. Send the exact tower name, since several buildings share similar names, and say which entrance has the service lift.",
      "## Before you book: a short Marina checklist",
      "Stand under each outlet with the system running for ten minutes and note which feels weak. Look at the ceiling around every grille for yellow marks or swelling paint. Find the access panel and check whether furniture, a wardrobe top or a light fitting blocks it. Ask building security whether a ladder and a vacuum machine must come through the service entrance. Finally, check your tenancy contract or owners association rules for who pays for work inside the ceiling. Five minutes of this often turns two visits into one, because the technician arrives with the right access and the right expectation.",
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
      },
      {
        "q": "My flat faces the water and one grille drips. Is the duct broken?",
        "a": "Not necessarily. Humid air entering through an open balcony door can condense on a cold grille while the duct itself is sound. Close the doors, run the cooling for a day and watch. If dripping continues with everything closed, ask for the drain, the insulation and the duct joint above that grille to be checked."
      },
      {
        "q": "Can work be done while I am at the office?",
        "a": "Only if your building and you agree who opens the door and signs the contractor in. Send that name in advance, move valuables and ask for photographs of the panel before and after, so you can see what was done."
      },
      {"q": "How often should a Marina flat's ducts be cleaned?", "a": "It depends on use, dust and whether balcony doors are often open. Have the system inspected once a year and clean when dust or odour is actually found."},
      {"q": "What is the estimated price for duct cleaning in Dubai Marina?", "a": "Estimated price: AED 300 to 600 for a studio or 1 bedroom and AED 500 to 900 for 2 to 3 bedrooms. The final price is decided after a site visit."}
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
      "## Districts, apartment blocks and circular villa streets",
      "Nakheel laid out JVC in numbered districts, from 10 to 19, and the property type changes as you move between them. Apartment buildings dominate many plots, townhouses and the older Nakheel villas sit in curved streets, and District 19 is known for larger Circle Villas around the central park. Telling us your district number helps us guess the likely system before we arrive: a studio in a new block needs a very different visit from a four bedroom villa. Because buildings here were completed in many different years by many different developers, there is no single JVC standard for duct material, access panel size or unit position.",
      "## When a building next door is going up",
      "Plots are still being developed, so a flat can face a construction site for a year or more. During excavation and block work, fine grit settles on balconies and door tracks and finds its way to return openings. Keep a spare filter, check the existing one every two or three weeks during heavy works and keep the balcony closed while the AC runs. If grey dust returns to the grilles days after a filter change, ask whether the return box or ceiling void has gaps.",
      "## Developer handover questions",
      "For newer flats, keep the snag list and warranty letter. Before anyone opens a duct or cuts a new panel, check in writing whether the developer must be told. Photograph the inside of the access panel on the first day you have it, because those pictures show later whether debris or a loose joint was there from the beginning. Renters should send the same photos to the landlord at move in.",
      "## A simple JVC home check",
      "Walk through once with the AC running. In apartments, listen beside the hallway panel for hissing, which can mean air escaping at a joint. In townhouses, compare the top floor with the ground floor at the same time of day. In villas, count outdoor units and match each to a thermostat, since this shows how many duct systems you really have. Write the district, building or cluster name, and the floor. Take one photo of the ceiling in the problem room and one of the filter. These details let us tell you honestly whether you need cleaning, a repair or only a new filter.",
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
      },
      {
        "q": "My JVC studio has a unit on the wall. Do I need duct cleaning?",
        "a": "No. A wall mounted split blows air straight into the room and has no duct network. It needs a coil, filter, fan and drain service instead. Send a photo and we can confirm which type you have before anyone visits."
      },
      {
        "q": "The developer is still on site for repairs. Should I wait?",
        "a": "Report defects to the developer first while cover applies, especially leaks or loose ducting. Outside work on the same parts may affect that cover, so get the position in writing before booking a repair. A visual check with photos can still help you describe the fault clearly."
      },
      {"q": "What is the estimated price for duct cleaning in JVC?", "a": "Estimated price: AED 300 to 900 for apartments, and from AED 900 for 3 to 4 bedroom villas and townhouses. The final price is decided after a site visit."},
      {"q": "Can one room in a JVC townhouse be repaired on its own?", "a": "Often, yes. If the fault is in one branch or grille, that part can be repaired after the unit and the other outlets are checked."}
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
      "Work in offices is usually planned for early evenings or Saturdays. Building management may require a permit, insurance papers and a worker list. Tell us your cluster, tower and floor, and any limits on noisy work.",
      "## Twenty six clusters around the lakes",
      "JLT is organised into clusters lettered A to Z, most with two or three towers, set around man made lakes. Some towers are residential, some are offices and some mix both, so two neighbours in one cluster may have completely different access rules. The first tower was completed in 2006, which means parts of the district are now approaching two decades of use. In a building of that age it is reasonable to ask when the fan coil units, valves and flexible connections were last replaced, and whether earlier tenants altered the ducts during a refit.",
      "## Free zone offices and frequent fit outs",
      "JLT is home to many companies registered with the DMCC free zone, and small office suites change hands often. A new tenant usually inherits ceilings, diffusers and dampers arranged for somebody else's desk plan. Before signing off your own fit out, walk the suite with the drawing and confirm that each enclosed room has a supply outlet and a route for return air. A glass meeting room added without either will feel stuffy within minutes, and no amount of cleaning will change that.",
      "## Planning around the tower",
      "Ask building management which days allow noisy work, whether a permit and insurance certificate are needed and how visitor parking is arranged in your cluster. Give the cluster letter as well as the tower name in your message. If the suite shares a ceiling void with the corridor or a neighbouring unit, mention it, because access may need their agreement.",
      "## What to prepare for an office visit",
      "Draw a quick plan showing rooms, outlets and where people sit. Mark complaints with the time they happen. List any changes made during your lease, such as a new server cupboard or a closed meeting room. A server cupboard without its own cooling or return path can heat a whole corner of a suite. Ask your building for the as built drawing if one exists, and do not rely on it blindly, because earlier tenants may have moved branches without updating it. With the plan in hand, a technician can test the outlets in a logical order and leave you a record for the next tenant or your landlord.",
      "## How to prepare for a visit in Jumeirah Lake Towers",
      "Facility managers in JLT should keep a simple plan of the floor showing each fan coil unit and the diffusers it feeds. After a few refits this is often the only reliable record. Mark rooms added after the original fit-out, and note which have a ceiling return and which rely on a door gap. Residents in the same clusters can do a smaller version: list each grille, its room and any stain or noise. Before contractors arrive, confirm with building management whether chilled water or fire system isolations need notice, and whether dust sheets and smoke detector covers require a permit. Never cover a detector without that approval. Ask for before and after photos labelled by zone so the file is useful at the next renewal or handback."
    ],
    "faq": [
      {
        "q": "Can you work after office hours?",
        "a": "Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. Building access rules still apply."
      },
      {
        "q": "We are moving out. Is duct work part of reinstatement?",
        "a": "Check your lease and the landlord's reinstatement list. An inspection with photos helps record the condition at handback."
      },
      {
        "q": "Can the work be done on a weekend?",
        "a": "Saturday work can be requested; Sunday is our day off, apart from emergencies. Many towers require a permit requested in advance for weekend or evening work, and some limit noise. Ask management first, then send us the permitted window so the visit fits inside it."
      },
      {
        "q": "Who is responsible for ducts in a leased office?",
        "a": "It depends on your lease and the building rules. Commonly the fan coil or chilled water side and the branches inside the suite are treated differently. Check the maintenance clause and get written approval before repairs or new openings."
      },
      {
        "q": "Can you check before we move into a suite?",
        "a": "Yes, with landlord permission and power on. Photos of outlets and ceiling space record the starting condition for your handover."
      },
      {
        "q": "What if the drawing does not match?",
        "a": "Follow what is actually installed and mark the differences, so the next fit out starts from correct information."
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
      "## A district built for mixed use",
      "Business Bay places office floors, apartments, hotels and ground floor outlets close together along the Dubai Water Canal. One tower can contain a clinic, a consultancy and several hundred homes, each with different hours and different demands on the cooling system. A home is used mainly morning and night, while an office runs at full load through the day with people and computers adding heat. When you describe a problem, say when it happens as well as where. A room that is only warm at three in the afternoon tells a different story from one that is warm at all hours.",
      "## Glass, sun and uneven rooms",
      "Many buildings here have large glazed walls. Desks and sofas beside west facing glass can feel hot although the duct is delivering the designed amount of air. Before assuming a fault, compare the air temperature at the outlet in the warm room with a comfortable one. Similar readings suggest heat gain or too little air for the load. Very different readings suggest insulation loss, a closed damper or a damaged branch along the way. Blinds, a balanced damper or an added outlet may each be the right answer.",
      "## Roads, works and timing",
      "Traffic around the district is heavy at office peaks, and loading bays in towers are often booked. Request a slot outside those hours where possible. For offices, decide beforehand who signs the building permit, who unlocks the rooms at night and who receives the photographs. For a serviced apartment operator, group empty units on one day so equipment is brought up once. Send the tower name, floor and unit number together.",
      "## A one week diary that helps diagnosis",
      "For five working days, note three readings from each complaint room: how it feels in the morning, mid afternoon and at home time, the thermostat setting and the number of people present. Add whether blinds were open. Patterns appear quickly. Heat that follows the sun points to glazing. Stuffiness that follows head count points to air supply and return. A fixed problem at all hours points to the duct, damper or unit. This costs nothing and gives the technician something better than a single impression taken at a quiet moment.",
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
      },
      {
        "q": "Our meeting room is stuffy only when full. Will cleaning fix it?",
        "a": "Probably not on its own. A full room needs enough supply air and a way back to the unit. Cleaning helps if outlets or ducts are clogged, but a missing return, a closed damper or too little capacity need a different fix. Ask for the airflow to be checked first."
      },
      {
        "q": "Can you work after office hours?",
        "a": "Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. Your tower may also need a permit and a staff member present. Arrange both, then send the floor, unit number and time window."
      },
      {
        "q": "Do you give photos for building management?",
        "a": "Ask when booking. Before and after pictures and a short note help a tenant show the landlord or management what was found."
      },
      {
        "q": "What if the duct belongs to the building?",
        "a": "Then management must arrange or approve it. We can describe what we saw inside your unit so you can raise it with them."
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
      "## Homes around Burj Khalifa and the Boulevard",
      "Downtown Dubai gathers apartment towers, serviced residences and hotels around Burj Khalifa, Dubai Mall and Sheikh Mohammed bin Rashid Boulevard. Residents often expect a quiet, clean finish, and duct work here has to respect stone floors, painted gypsum and fitted joinery. Protection of the route from the lift to the unit is part of the job, as is agreeing where waste and removed material will go. Ask your building what its contractor rules say about working hours, since event nights and New Year celebrations can restrict access to the whole district.",
      "## Slot diffusers and hidden units",
      "Linear slot outlets look neat but are harder to read than square grilles. A dark line along one edge can be dust caught where room air is pulled into the supply stream, and it does not always mean the duct inside is dirty. A technician should open the plenum box behind the slot and look before recommending cleaning. Check too that curtain pockets and ceiling coves have not been built across the outlet, which throws cold air back on to itself and can cause sweating on the plaster.",
      "## Flats that stand empty",
      "Owners who visit a few times a year often switch the AC off to save cost. Closed, humid rooms can then smell when the system restarts, and dry drain traps can add odours that seem to come from the vents. Ask your caretaker to run the cooling and pour water into floor drains on a schedule, and to photograph the ceilings at each visit. Those notes make it much easier to judge whether an inspection is needed before you arrive.",
      "## Protecting a finished home",
      "Agree the protection plan before the visit. Floor runners should go from the door to the panel, furniture below should be moved or covered, and the panel edge should be handled with clean gloves so fingerprints do not mark paint. Smoke detectors near the work area may react to dust, so ask building management whether they need to be isolated and by whom. Do not let anyone cover a detector without that approval. Keep children and pets in another room. When the work ends, run the system for fifteen minutes while the technician is still there, so any rattle, smell or loose panel is seen at once.",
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
      },
      {
        "q": "Is there a way to check the duct without opening the ceiling?",
        "a": "Sometimes. A camera can often go in through an existing grille or panel. Where bends or dampers block the view, a new access point may be the only honest way to see further, and that should be approved by you and the building first."
      },
      {
        "q": "Do serviced apartments need a different schedule?",
        "a": "They benefit from regular filter checks because guests change and settings vary. Base duct cleaning on what inspection shows, not on a fixed calendar, and keep a record per unit for the operator."
      },
      {
        "q": "What should an owner abroad arrange?",
        "a": "Name a person to open the flat and approve findings, confirm the building permit and ask for photos of each unit and outlet."
      },
      {
        "q": "Can grilles be cleaned without the duct?",
        "a": "Yes. If inspection shows the duct is clean, wiping or washing the grilles may be all that is needed."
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
      "## Trunk apartments, frond villas and the crescent",
      "The Palm has three parts that behave differently. The trunk carries apartment buildings, including the mid rise Shoreline blocks. The fronds are gated streets of villas, among them Garden Homes, Signature Villas and Canal Cove homes, each with water behind. The crescent is mainly hotels and resorts, with some residences. A trunk apartment visit is usually short and arranged with building security. A frond villa visit needs gate registration for people and vehicle, more time and often more than one unit to open.",
      "## Salt air and outdoor parts",
      "With sea on both sides of a frond, metal outdoors ages quickly. Where ducts or units sit on roofs or terraces, look for flaking paint, rust at fixings and torn outer covering on insulation. Once the outer skin fails, moisture reaches the insulation and it stops doing its job. Inside, check the rooms that open to the beach or pool, since warm wet air arriving through an open slider condenses on cold grilles. Keeping those doors closed while cooling is the cheapest protection available.",
      "## Older renovations",
      "Many villas have been extended, opened up or fully refitted since the island was first occupied. A new double height lounge or enclosed terrace may still be fed by ducts sized for the earlier layout. If a refit is planned, have the existing runs photographed while the old ceiling is down. It is far cheaper to replace a tired branch then than to cut into a finished ceiling a year later.",
      "## Planning a whole villa visit",
      "On a frond, travel and gate entry take time, so use the visit well. List every room with a concern, even minor ones. Unlock roof access, plant rooms and service cupboards beforehand. Tell us if the terrace or garden has recently been landscaped or power washed. Ask for each unit to be photographed with a label. At the end, request a short list separating what was fixed, what needs parts and what only needs watching. This matters for owners who live abroad and rely on a house manager, because the pictures and list let you decide without being there.",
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
      },
      {
        "q": "Does salt air damage the inside of ducts?",
        "a": "The main effect of salt is on exposed metal and outdoor equipment. Inside, moisture is the bigger concern, especially where doors to the water stay open. Inspection should look at both, instead of assuming damage from the location."
      },
      {
        "q": "Can you work on a unit on the roof in summer?",
        "a": "Roof surfaces become extremely hot, so early morning is safer and often more accurate for testing. Urgent leaks are assessed sooner, and safe access has to be confirmed before anyone goes up."
      },
      {
        "q": "What should a trunk apartment resident send?",
        "a": "Building name, floor, unit number, photos of the hatch and grilles, and your management office's contractor rules. That is usually enough to plan the visit and the permit."
      },
      {
        "q": "Can a house manager book on behalf of an owner?",
        "a": "Yes. Say who approves costs and how findings should be shared, so the owner sees the photos before extra work."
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
      "## One of Dubai's established villa communities",
      "Emaar launched Arabian Ranches in 2004, and it is made up of gated sub communities such as Al Reem, Saheel, Mirador, Palmera and Alvorada, each with its own architectural style. Home sizes range from compact townhouses to large golf side villas. Homes from the early phases are now around twenty years old. That is long enough for units to have been replaced at least once in some houses, and for flexible ducts, tape and insulation jackets in hot roof spaces to show their age. Say which sub community and villa type you live in, as neighbours with the same type usually share a similar unit layout.",
      "## Reading an older villa system",
      "Start at the unit and work outwards. The plenum is where old meets new after a replacement, and a gap there loses cooled air straight into the roof. Then follow each branch: look for sagging between supports, crushed sections where someone stepped or stored a box, and joints held only by tape that has dried out. Return ducts matter as much as supply. A leak on the return side draws hot, dusty roof air into the system and spreads it to every room.",
      "## Planning a staged repair",
      "Not every villa needs everything replaced at once. Ask for findings ranked as urgent, this year and can wait. Urgent usually means open joints, active drips and wet insulation. The rest can be planned for the cooler months, when a unit can be off for longer and roof work is kinder to the people doing it.",
      "## Before the summer starts",
      "March and April are good months to look ahead. Change or wash filters, run each unit for an hour and stand under every outlet. Check the drain outlet outside for a steady drip, which shows water is leaving as it should. Look at ceilings in upstairs rooms for new marks. If a unit struggles in spring, it will struggle far more in August, and roof work then is slower and harder. Booking early also gives time to order a part, repaint a ceiling or get any community permission without pressure. A short written note after each check builds the history your house may be missing.",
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
      },
      {
        "q": "How long does a villa duct job take?",
        "a": "It depends on the number of units, access and what is found. One unit with easy access is a much shorter task than five units with roof runs. Send photos and a unit count so we can give a realistic window instead of a guess."
      },
      {
        "q": "Do I need community approval?",
        "a": "Work inside your home usually does not change the outside, but contractor entry and any external alteration can need notice or approval. Check with community management and tell us their requirements when you book."
      },
      {
        "q": "Should I check ducts before repainting upstairs?",
        "a": "Yes. Any new hatch or ceiling repair is best done before paint goes on. A short inspection first can save patching fresh work."
      },
      {
        "q": "What if only one unit is old?",
        "a": "Deal with that one. Units in a villa are independent, so there is no need to open the others unless they show symptoms."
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
      "## Four parts with different housing",
      "Al Barsha is commonly divided into Al Barsha 1, 2, 3 and Al Barsha South. Most apartment buildings and shops are in Barsha 1 and in the southern part, while Barsha 2 and 3 are mainly quieter villa streets. That split decides what a visit looks like. In Barsha 1 the question is often whether a flat has ducts at all. In Barsha 2 and 3 it is usually how many units a villa has, where they sit and what has been changed since it was built.",
      "## Independent villas, individual histories",
      "Unlike a master developed gated community, many villas here are separately owned and built or altered at different times. There may be no shared drawing and no common unit position. Expect the first part of an inspection to be detective work: tracing which outlet belongs to which unit, finding hatches and checking for old runs left above ceilings. Keep the resulting sketch. It will save time and cost at every later visit and helps a new tenant report faults clearly.",
      "## Compound and staff housing",
      "Where one compound holds several similar homes, inspecting one first is a sensible way to learn the arrangement, then the others can be planned with better estimates. In shared accommodation, filters may be nobody's job. Put one name and a monthly date against it. A clogged filter lowers airflow, can freeze the coil and leads to water that looks like a duct leak. Include building number, street and whether access is through a watchman.",
      "## Finding out what you have",
      "Start outside. Count the outdoor units or roof packages and note which rooms stop cooling when each thermostat is off. Then look inside for long slot or square grilles fed from above, which suggest ducts, or white wall boxes, which are split units without them. Many Barsha houses have both, added at different times. Draw a rough sketch and mark it. This single exercise stops you paying for the wrong service and lets a technician quote on the parts that really exist. If something is unclear, send the sketch with photos and ask.",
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
      },
      {
        "q": "Do you work in villas with both split and ducted units?",
        "a": "Yes, the duct services apply to the ducted parts. We will say which units have no ducts, so you are not charged duct work for them."
      },
      {
        "q": "Is it worth replacing very old ducts?",
        "a": "Only when inspection shows damage, wet or collapsed insulation or repeated failures. A sound run can stay. Ask for photographs and a reason for each section proposed for replacement, then compare the cost with a targeted repair."
      },
      {
        "q": "Can you visit on short notice in Al Barsha?",
        "a": "Message us with your area number, photos and the problem. We confirm the earliest slot we have, and urgent water leaks should be mentioned first."
      },
      {
        "q": "What should a new tenant check?",
        "a": "Run every unit, note weak rooms and ceiling marks, photograph filters and send the list to the landlord in the first week."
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
      "Parking and unloading are the main constraints, so early morning or early evening slots often work best. Trading hours matter to shop owners. Send us a location pin, the floor number and whether there is a lift.",
      "## One of the oldest trading districts",
      "Deira grew up beside Dubai Creek around its souks, and the Gold, Spice and Perfume Souks still draw crowds. Naif is made up largely of older mid rise apartment, shop and hotel buildings on narrow, congested streets. In buildings like these, cooling has often been added or replaced piece by piece over many years. One floor may have window units, the next a ducted system fitted during a shop refit. Do not assume your premises match the one next door.",
      "## Shops, stores and open fronts",
      "A shop door that stays open all day lets in heat, humidity and street dust, and the system never settles. Where possible, use an air curtain or keep the door closed and check how quickly the filter loads over two weeks. Goods stacked to the ceiling block grilles and returns, a common cause of a hot sales floor. Perfume and incense linger in duct lining and on coils, so tell the technician what you sell. That affects what can sensibly be cleaned and whether part of a lined duct should be replaced.",
      "## Old buildings need gentle methods",
      "Where metalwork or lining is aged, strong brushing can do harm. A camera or visual check comes first. If a section is corroded, soaked or falling apart, repair or replacement is safer than cleaning it. Parking is the practical limit here, so share a map pin and the nearest loading point, and suggest a time before shops open or after they close.",
      "## Keeping a small business open",
      "A shop or office in Deira cannot always close for a day. Plan the work in zones. Cover stock below the panel, move food and open goods out of the area and agree which unit is off and for how long. Choose the slowest trading hours. Ask for the floor to be left clear before customers return. If the building has a single unit serving several shops, speak to the landlord and neighbours first, because switching it off or opening it affects all of them. Get the landlord's consent in writing for any new panel or replaced section, and keep the invoice and photos for municipality or licence questions.",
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
        "a": "Our base is in JLT. Message us to agree a time."
      },
      {
        "q": "Is your team near Deira?",
        "a": "Our base is in JLT. Arrival still depends on traffic, parking and the day's bookings, so send your location and preferred time on WhatsApp and we will confirm."
      },
      {
        "q": "The building is very old. Can cleaning damage the duct?",
        "a": "It can if the metal or lining is weak and the method is aggressive. That is why inspection comes first and why some sections are better repaired or replaced than brushed."
      },
      {
        "q": "Can work be split over two nights?",
        "a": "Yes, if each stage is closed safely before the business opens. Agree the stages and price in advance."
      },
      {
        "q": "Do you need the trade licence name?",
        "a": "Not to ask a question. Some buildings want company details for entry, so check with your landlord."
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
      "## The other side of the Creek",
      "Bur Dubai takes in neighbourhoods such as Mankhool and the historic Al Fahidi area, with dense streets of apartments, shops, offices and hotels. Much of the building stock is mature. The metro and abra crossings make it busy at all hours, and ground floor premises often share a building with families upstairs. A visit here usually depends on access: where a vehicle can stop, whether there is a service lift and whether the landlord's watchman holds the roof key.",
      "## Apartments above shops",
      "When homes sit above restaurants or workshops, smells can travel through shared voids, pipe shafts and gaps in ceilings. Before blaming the duct, notice whether the odour is present with the AC switched off. If it is, look for openings around pipes and bathroom extraction. If it appears only when the fan runs, the return path or ceiling plenum may be drawing air from a neighbouring space. Sealing that path solves more than any spray.",
      "## Clinics, salons and small offices",
      "Partitioned premises need each room thought through. A treatment room with a closed door and one supply outlet but no return builds pressure, and air simply stops arriving. A transfer grille or a gap under the door may be needed. Hairdressers and nail salons produce particles and fumes that load filters fast and call for proper extraction in addition to cooling. Note licence or hygiene requirements that apply to your premises and share them before work begins, so materials can be chosen to suit.",
      "## Questions worth asking your landlord",
      "Before any work, ask who owns the cooling equipment, when it was last serviced and whether there is an annual maintenance contract. Ask where the hatch and isolator are and who holds the roof key. Ask whether other tenants share the unit or the ceiling void. In older Bur Dubai buildings these answers are often held by the watchman, not the office, so speak to him too. Write them down. A contract holder may need to attend or be informed, and doing this first avoids a dispute over who touched the system. It also means the technician does not spend the visit searching for a switch.",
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
      },
      {
        "q": "My flat smells of food from downstairs. Is that a duct problem?",
        "a": "It might be a shared void, a pipe gap or the AC drawing from the wrong space. Test with the fan on and off and tell us what changes. The fix is usually sealing the path, not perfuming the duct."
      },
      {
        "q": "Can you help with a small clinic?",
        "a": "Yes for duct inspection, cleaning, repair and related work. Share any hygiene or licensing conditions beforehand, and plan the work when patients are not present."
      },
      {
        "q": "What if there is no access panel at all?",
        "a": "We first see what can be checked through the grilles. If an opening is needed, its position, finishing and landlord approval are agreed before anything is cut."
      },
      {
        "q": "Can a shop and the flat above share one visit?",
        "a": "If one party owns or controls both, yes. Otherwise each needs to agree access and payment for its own part."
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
      "## A neighbourhood from the 1970s onwards",
      "Al Karama began developing in the 1970s and has largely kept its shape of mid rise blocks, markets and busy food streets between Umm Hurair and Zabeel Park. Many buildings lack the amenities of newer districts, and cooling arrangements reflect decades of individual replacements. It is common to find flats in one block cooled differently from each other. The practical first step is identification, and a photograph does that job faster than a description.",
      "## If you have window or split units",
      "These have no duct network, so duct cleaning is not what you need. A weak or smelly split usually calls for cleaning of the filter, coil, fan drum and drain tray. We would rather say so on WhatsApp than sell a visit that cannot help. Keep this in mind when comparing offers: a per outlet duct price quoted for a flat with no ducts is a sign to ask more questions.",
      "## If your shop or office is ducted",
      "Restaurants around the market run long hours, and warm kitchens raise the load on the dining area. Keep the kitchen extract separate and maintained, because greasy air reaching an AC return coats filters and linings and can become a fire risk. Tailors and textile traders generate lint that mats filters within weeks. For small offices, check that added partitions still leave air a way back to the unit. Evening parking fills quickly near the market and restaurants, so a morning slot often saves time for everyone, including your own customers.",
      "## Five minute identification test",
      "Look up in each room. A white box high on a wall or a unit set into a window has no duct. A grille in a lowered ceiling usually means a short duct behind it. Switch one thermostat off and see which rooms stop. Open the grille only if it lifts out safely and never put a hand near wiring. Photograph what you see, including the filter. Send these with the building name and floor. You will get a straight answer on whether duct work applies, which unit needs attention and whether the landlord should be involved before anything is opened.",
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
      },
      {
        "q": "What does it cost to find out?",
        "a": "Send photos first on WhatsApp so we can tell which system you have. Charges for a site inspection are confirmed before the visit, and you decide whether to go ahead."
      },
      {
        "q": "Can lint from my tailoring shop block ducts?",
        "a": "It can collect on filters, return ducts and coils. Frequent filter cleaning prevents most of it. If lint is visible past the filter, ask for the return side and unit to be inspected."
      },
      {
        "q": "Can a whole building be checked for a landlord?",
        "a": "Yes. Start with a few representative flats, confirm which have ducts and then plan the rest. This avoids pricing duct work for flats that have only split units."
      },
      {
        "q": "When is the easiest time to visit?",
        "a": "Mornings usually, before markets and food streets fill up. Tell us where a van can stop briefly."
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
      "Traffic and parking are busiest at school and office times, so mid-morning or early evening visits can be easier. Mention whether your building is on the Dubai side and whether management needs notice.",
      "## High rise family living by the Sharjah border",
      "Al Nahda is split into Al Nahda 1 and 2 and sits next to Al Qusais and the Sharjah district of the same name, with mostly high rise apartments alongside shops and hotel apartments. Flats are often occupied all day, with the cooling rarely switched off during summer. Long running hours mean filters load quickly and drain lines work hard. A drain that was adequate in spring can block in August, which is when many ceiling stains are first noticed.",
      "## Sorting drip from leak",
      "Before calling it a duct fault, look at timing. Water that appears steadily after hours of running often points to the drain tray or line. Beads or patches that appear on humid days along a duct route suggest poor insulation. Water that continues with the AC off suggests plumbing or the flat above. Note which of these you see and include it in your message. It helps the right person arrive, which may be a plumber rather than a duct technician, and we will say so if that looks likely.",
      "## Living around the work",
      "In a compact flat, the unit is often above the only hallway. Plan an hour or two when small children can stay in a bedroom with the door closed, and move shoes, strollers and cabinets from under the panel. Evening traffic towards Sharjah is heavy, so late morning appointments tend to run closer to time. Mention whether your building is on the Dubai side, since the two areas share a name and are easy to confuse on a map pin.",
      "## Running the cooling all summer",
      "When a system runs day and night, small habits matter. Check the filter every two weeks in the hottest months. Glance at the ceiling near the unit each time you do it. Keep bathroom and kitchen extractors working so the AC is not removing all the indoor moisture alone. Do not set the thermostat extremely low to cool faster, since it does not speed things up and makes cold surfaces more likely to sweat. If the flow drops suddenly or ice appears, switch cooling off, leave the fan on if safe and ask for a check. Running a frozen coil can lead to a flood when it thaws.",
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
      },
      {
        "q": "Water came through the ceiling at night. What should I do first?",
        "a": "Switch off the cooling, keep water away from sockets, move belongings and take photos. Tell building management, because the source may be above your flat. Then message us with the pictures and the time it started."
      },
      {
        "q": "How often should the ducts be cleaned here?",
        "a": "There is no single interval. Inspect when there is visible dust, smell, weak flow or after building works, and let the finding decide."
      },
      {
        "q": "Can a ceiling stain be painted over?",
        "a": "Not until the source is fixed and the material is dry, or the mark is likely to return."
      },
      {
        "q": "Is a building permit needed?",
        "a": "It depends on the tower. Ask your management office and send us their answer."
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
      "## Homes on one side, industry on the other",
      "Al Qusais has a residential part, commonly numbered Al Qusais 1 to 3, and a large industrial area divided into five parts, with warehouses, offices and service companies near the Sharjah border. Green Line metro stations serve the district. The two halves need different thinking. A family flat raises questions about filters, comfort and water stains. A warehouse office raises questions about contamination, roof exposure and keeping a business running.",
      "## Offices attached to warehouses",
      "An office box inside or beside a warehouse is often surrounded by hot, dusty air. Any return duct running through that space must be tight, because a small leak pulls warehouse air straight into the office. Check doors between the two areas, ceiling tiles that have been pushed aside for cabling and the filter frame itself. Packaged units on roofs deserve a look at duct connections, outer cladding and the point where ducts enter the building, where rain and washing water can get in.",
      "## Families in the residential blocks",
      "Blocks vary in age and type. Ask your watchman or landlord whether cooling is central, split or ducted before booking. Where a unit is ducted, families report dust on furniture more than anything else, and the cause is often a missing or ill fitting filter. Try that fix first and watch for two weeks. If dust still streaks around the grilles, an inspection of the return side is the next step. Industrial sites should also tell us about shift times and entry passes.",
      "## A maintenance routine for warehouse offices",
      "Set a monthly walk through. Look at the filter, the door seals between office and storage, ceiling tiles, outlets and any roof duct you can see safely from an approved position. Note washing, painting or welding done nearby, since each affects what the system draws in. Keep safety data on stored goods available if vapours are a concern, and never rely on duct cleaning to solve a fume problem that needs extraction or separation. Record every visit against the unit number. When a fault returns, that history shows whether it is the same joint, a new one or a working practice that needs to change.",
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
      },
      {
        "q": "Can you service packaged rooftop units' ducts?",
        "a": "We handle the ductwork side: inspection, cleaning, repair and insulation. Roof access must be safe and permitted by the site, so share your entry and safety rules before the visit."
      },
      {
        "q": "We share a building with other firms. Who approves work?",
        "a": "Usually the landlord or facility manager where ducts or roof space are shared. Get that approval in writing and send it with your booking."
      },
      {
        "q": "How should a warehouse office prepare for work?",
        "a": "Cover desks and computers below the access points, stop forklift movement near ladders and name one person to approve findings. Tell us about hot work rules and required safety gear."
      },
      {
        "q": "Do family flats need a permit?",
        "a": "Some buildings only ask the watchman to be informed, others want written notice. Ask before the appointment."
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
      "## Established family streets under the flight path",
      "Mirdif has been a popular residential district since the 1990s. It mixes independent villas with gated low rise communities including Uptown Mirdif, Ghoroob, Shorooq and Mirdif Tulip, and it sits close to Dubai International Airport, with Al Warqa to the south and Al Mizhar to the north. Its age means many homes have been through several tenants, several AC contractors and perhaps a few repainted ceilings.",
      "## Villa or low rise apartment",
      "In the apartment communities, the work usually resembles a tower flat: one or two concealed units, short runs and building security to inform. In an independent villa there may be roof mounted package units with ducts dropping through the slab. That drop is a weak point. Seals around it can fail, letting water in during rain or hot air into the duct. Roof runs should have intact cladding and raised supports so they do not sit in standing water.",
      "## Tenant and landlord",
      "Much of Mirdif is rented. Before approving work, read the maintenance clause and any annual contract the landlord holds. Send photos with the date and ask for written approval for repairs inside ceilings or on the roof. When moving in, run every unit for a day and report weak or damp rooms at once, while responsibility is clear. Aircraft and road noise can make it hard to judge duct rattles, so close windows when you listen.",
      "## Checks after a windy or rainy day",
      "Look around ceiling grilles under roof runs for new damp marks. From a safe place, see whether outer cladding has lifted or a support has shifted. Do not walk on wet roofs or step on ducts. Indoors, check filters after dusty wind, as they can clog in a day. If water appears, switch off that unit, protect electrics and photograph the spot and the time. Rain exposes gaps that stay hidden for months, so note the location even if the drip stops. A seal repaired in dry weather is far cheaper than a ceiling replaced after the next storm.",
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
      },
      {
        "q": "Is my villa in Uptown Mirdif treated like a flat?",
        "a": "The approach depends on the unit and duct layout, not the name of the community. Send photos of the panel and outlets, and any management rules for contractors."
      },
      {
        "q": "Why does a duct rattle only at certain times?",
        "a": "Loose metal, a damper blade, pressure changes or an outside noise can all cause it. Record a short clip with windows closed and note the fan speed, which helps locate the source."
      },
      {
        "q": "What if my landlord asks for proof of the fault?",
        "a": "Take dated photos and a short video showing the outlet or leak. After an inspection, share the finding and pictures with the landlord. Clear evidence usually gets approval faster than a description, and it records the condition if the matter comes up again at renewal."
      },
      {
        "q": "Can old villas have asbestos or other hazards near ducts?",
        "a": "Do not assume either way. If you see crumbling material of unknown type, do not disturb it. Tell us and have it identified by a qualified party before work."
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
      "## Apartments, two villa communities and a tech park",
      "Dubai Silicon Oasis is a planned free zone where homes sit beside technology businesses and universities. Residential choices include apartment buildings such as Silicon Gates and the villa communities of Cedre Villas, with over a thousand townhouses and villas, and Semmer Villas. Because homes in a villa community share a small number of layouts, a fault found in one house is worth checking in others of the same type, although each one still needs its own inspection.",
      "## Home working and extra heat",
      "Many residents study or work from a room that was drawn as a bedroom. A desktop computer, two screens and a closed door add heat and block the air's way back. If the study overheats by afternoon, try leaving the door ajar for a day and compare. A big improvement suggests the return path, and a transfer grille may help more than a bigger unit or a duct clean.",
      "## Business units and light industry",
      "The district also offers offices, light industrial units and warehouses. Laboratories and equipment rooms can have their own requirements for temperature and cleanliness, so tell us about them before any work, along with permits required by building or zone management. Schedule work that opens ducts for times when sensitive equipment can be covered or switched off. Ask for the report to list each unit by its tag number, which fits easily into a facility log and makes the next visit quicker to plan.",
      "## Setting up a simple asset list",
      "Whether you manage one villa or a floor of offices, list each unit, the rooms or zones it serves, filter size, access point and last service. Add a photo of each. Store it where the next person can find it. In a villa community with repeated layouts, neighbours can share what they learned about panel positions, though each system still needs its own check. In a business unit, this list supports audits and budgeting, and shows which zones use the most attention. It takes under an hour to start and each visit adds a line.",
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
      },
      {
        "q": "Do you need special permission to work here?",
        "a": "Some buildings and zones require contractor registration, insurance documents or a work permit. Ask your management office and tell us early, since approvals can take a few days."
      },
      {
        "q": "My study room is always warm. What should I try first?",
        "a": "Change the filter, leave the door slightly open and close blinds during strong sun. If it is still warm, ask for airflow at that outlet and the branch damper to be checked before considering new equipment."
      },
      {
        "q": "Can a fault in one Cedre or Semmer home affect the neighbour?",
        "a": "Each home normally has its own system, so faults are separate. Shared layouts only mean the same weak point may be worth checking in both."
      },
      {
        "q": "What should a business send before an estimate?",
        "a": "The unit count, floor area, system type if known, preferred hours, permit rules and a few ceiling photos. These let us plan equipment and time sensibly."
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
      "## Country themed clusters of low rise blocks",
      "International City is laid out in clusters named after countries and regions, with repeated low rise buildings, ground floor shops and Dragon Mart close by. Studios and one bedroom flats are common, and many households share compact spaces. Cooking, sleeping and drying clothes often happen within a few steps of the cooling unit, which affects odour and humidity far more than the condition of any duct.",
      "## Humidity in small homes",
      "Indoor laundry and cooking release a lot of water. If windows stay shut and extraction is weak, that water collects on the coldest surfaces, which are the grilles and the metal behind them. Use the extractor, cover pots and give washing some ventilation before cooling hard. If spots keep returning on a grille after these changes, take photos and ask for the neck of the duct and the insulation around it to be checked.",
      "## Shops at street level",
      "Retail units here may have several cassettes or a small ducted system. Cassettes are serviced as units and have no ducts to clean, while a ducted system has a supply run behind the ceiling that can be inspected. A photo of your ceiling tells us which you have. Parking is crowded in the evening, so mornings work better. Include the cluster name and building number exactly, as neighbouring buildings look almost identical and map pins can land on the wrong one.",
      "## Cheap habits that protect a small flat",
      "Clean the filter every two or three weeks. Run the bathroom fan after showers and cover pans when cooking. Dry clothes where air can leave the room. Keep sofas and cupboards from blocking the return. Wipe grilles with a barely damp cloth and dry them. Do not spray perfume or cleaner into outlets, since residue catches more dust and can irritate breathing. If your flat is shared, agree who does the filter and write the date on the panel. These steps cost almost nothing and often remove the smell or dust that made you think the ducts needed cleaning.",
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
      },
      {
        "q": "Black spots on the grille: is it mould?",
        "a": "It may be dust staining or growth from moisture, and a photo alone cannot settle it. Reduce humidity and ask for an inspection if marks return. Widespread or recurring growth should not just be wiped over."
      },
      {
        "q": "Who pays, tenant or landlord?",
        "a": "Your tenancy contract decides. Filters and light cleaning are often the tenant's job and repairs the owner's. Send photos to the landlord and get approval before paid work."
      },
      {
        "q": "Is a weak airflow always a dirty duct?",
        "a": "No. A blocked filter, iced coil, weak fan or closed damper can feel the same. Check the filter first. If flow is still weak, an inspection finds where the restriction is before any cleaning is sold."
      },
      {
        "q": "Can a shop be serviced outside opening hours?",
        "a": "Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. Agree the time with your landlord or security and make sure someone can give access and approve findings."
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
      "## Around three hundred low rise buildings",
      "Discovery Gardens in Jebel Ali holds about 26,000 apartments in roughly 300 low rise buildings, arranged in six garden themed clusters: Zen, Mediterranean, Contemporary, Mogul, Mesoamerican and Cactus. It has been occupied since around 2008, and a metro station serves the community. Such repetition is useful. Flats in one building style tend to place the unit and access panel in similar spots, so a clear photo from your flat often tells the technician what to bring.",
      "## Homes approaching twenty years",
      "At this age, the things to look at are flexible connections that have hardened, tape that has lifted, insulation that has slumped and grille seals that have gone. Ceilings may have been patched and repainted between tenants, sometimes sealing over the hatch. If a panel has disappeared under paint, say so, because reopening it adds a little time and finishing work. A repeat stain in the same place after repainting means the cause was never fixed.",
      "## Shared gardens and open windows",
      "Green courtyards invite open windows in winter. Pollen, soil dust and insects can then reach the return opening. A fitted filter and a closed window while cooling runs deal with most of it. For investors with several flats here, a simple table of unit dates, filter sizes and past faults across all of them helps plan visits together and compare quotations fairly. Visitor parking differs by building, so ask security before the appointment.",
      "## Moving in or moving out",
      "Flats here change tenants often, so use the handover. Run the cooling for thirty minutes in every room. Check each grille, ceiling corner and the access panel. Photograph the filter and record its size. Note smells before cleaners spray anything, because scent hides the clue. If you are leaving, keep the same record to show the condition you return. If you are arriving, send the record to your landlord the same day. A dated set of pictures settles most arguments about who caused a stain or blocked duct, and it gives a technician a clear starting point if a visit is needed.",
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
      },
      {
        "q": "My neighbour had no problem. Why do I have dust?",
        "a": "Same building style does not mean same condition. Your filter fit, return gaps, windows and past works may differ. Check those first, then ask for the return side to be inspected."
      },
      {
        "q": "Is a painted over access panel a problem?",
        "a": "It should open again for service. A technician can usually free it, but finishing may need touching up. Tell us beforehand and get the owner's agreement."
      },
      {
        "q": "Can several flats in one building be booked together?",
        "a": "Yes. Neighbours or a landlord can arrange one day, which makes parking and equipment easier. Each flat still gets its own check, photos and approval."
      },
      {
        "q": "What if my unit is above the bathroom?",
        "a": "Keep the floor clear and tell us the ceiling type. Bathroom steam near the unit can encourage moisture, so also check that the extractor works."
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
      "## Townhouses, villas and newer apartment blocks",
      "Nakheel developed Al Furjan between Discovery Gardens and Sheikh Mohammed bin Zayed Road, with sub communities including Quortaj, Al Hejaz, West Village, Murooj Al Furjan and Tilal, plus apartment buildings such as Masakin and several by private developers. A metro station serves the area. The townhouses usually have three or four bedrooms over two floors, so the upper floor under the roof is where comfort complaints tend to start.",
      "## Balancing two floors",
      "Cool air sinks down the stair while heat collects upstairs. If the top floor is warm and the ground floor cold, first check that both thermostats are set sensibly and that stair doors, where fitted, behave the same way during your test. Then compare airflow at each upstairs outlet. One weak outlet suggests its own branch or damper. All of them weak suggests the unit, filter or main duct. Writing this down before the visit saves diagnostic time.",
      "## Newer apartments and ongoing building",
      "Several apartment projects are recent or still being finished. Dust from nearby plots and leftover debris from fit out are the realistic early problems. Look at the first filter after a month of living there and keep a photo. Give the developer written notice of any water mark while defect cover applies. Gate or concierge registration is often needed, so send the technician's visit time to security in advance.",
      "## A checklist for townhouse owners",
      "Each season, test both floors with stair and room doors in their normal positions. Note the warmest room. Check roof access is clear and safe to open. Look under upstairs ceilings for marks and at outlets for dust streaks. Ask anyone who did lighting or gypsum work whether they moved a duct or cut near one, because downlights installed later are a known way to pierce flexible runs. Keep invoices and photos together. If you sell or let the home, that folder shows the system has been looked after and helps the next person report faults precisely.",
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
      },
      {
        "q": "Can new downlights damage a duct?",
        "a": "Yes, if they are cut into a space where a duct or its insulation lies. If airflow dropped or a damp patch appeared after lighting work, mention it and the room."
      },
      {
        "q": "Is my apartment block treated differently from a townhouse?",
        "a": "Usually yes. Apartments tend to have shorter runs and building rules for entry, while townhouses have longer branches under the roof. Send the building or cluster name."
      },
      {
        "q": "My upstairs bedroom is warm only at night. Why?",
        "a": "Closing the door can trap supply air without a return, and roofs release stored heat into the evening. Try the door ajar for one night and keep a note. If nothing changes, ask for the branch, damper and roof insulation above that room to be looked at."
      },
      {
        "q": "Do you need the developer's name?",
        "a": "It helps for apartment buildings, because access rules and layouts differ between developers. Add the building or sub community name in your first message."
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
      "## Low rise villas beside the beach",
      "Jumeirah stretches along the Gulf coast between Al Wasl, Al Safa and Umm Suqeim. It is largely low rise: family villas, some of them built decades ago, and former houses now used as cafes, salons, clinics and nurseries along the main roads. A villa turned into a business asks far more of its cooling than a family ever did, with doors opening all day and several people in rooms drawn for one.",
      "## Age hides above the ceiling",
      "In an older house, new units may hang on ducts that are much older. Check the material and condition of what remains. Look for rigid metal with rust, lined sections shedding fibre and flexible ducts with cracked outer skin. Older insulation may be thinner than would be chosen today, so sweating appears on humid summer evenings. Replacing the worst lengths during a repaint or refit causes the least disruption.",
      "## Coastal care",
      "Salt and moisture settle on anything outdoors. Rinse free of garden spray any outdoor unit area and keep plants clear of openings, without directing water at duct cladding or electrics. Rooms facing the sea often have the most open doors and therefore the most condensation on outlets. For nurseries and clinics, tell us about occupancy hours and any product restrictions, and plan work for closed days. Street parking is limited outside busy frontages, so mention where a van can stop.",
      "## Converting a villa for business use",
      "Before opening a cafe, salon or nursery in an older house, have the cooling and ducts assessed against the new use. Count the people expected, the heat from appliances and the rooms with doors. Kitchens and treatment areas need their own extraction, separate from the comfort system. Ask what approvals your licence requires and involve the right consultant for design. Duct installation or modification is far easier before ceilings are closed and furniture arrives. Afterwards, set a filter schedule that matches opening hours, not a home routine, and name the person responsible for it.",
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
      },
      {
        "q": "How old is too old for a duct?",
        "a": "Age alone does not decide. Condition does. Rust, loose lining, torn covering, wet insulation and repeated leaks are the signs that matter, and inspection shows which are present."
      },
      {
        "q": "Can you match grilles to the old style of the house?",
        "a": "Tell us the look you want and send photos. Size and airflow come first, then finish. Options are confirmed before anything is ordered."
      },
      {
        "q": "My villa is now a salon. Is comfort cooling enough?",
        "a": "Often not on its own. Sprays, hair and chemicals usually need dedicated extraction and fresh air arranged by a qualified designer. Duct cleaning can remove deposits, but it cannot replace ventilation. Share your licence conditions so any duct work fits them and is done while the salon is closed."
      },
      {
        "q": "Can work be done without repainting the ceiling?",
        "a": "Where an existing hatch gives access, usually yes. If a new opening is needed, cutting and finishing are agreed first. In an older house, ask who will match the paint and keep a little of the original if you have it."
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
      "## Three numbered neighbourhoods on the coast",
      "Umm Suqeim lies between Jumeirah and Al Sufouh and is usually described as Umm Suqeim 1, 2 and 3, with Kite Beach and the Burj Al Arab nearby. Homes are mostly detached and semi detached villas, from three bedrooms to very large houses, with a few gated compounds. Older homes stand beside new rebuilds, so the age of your own house matters more than the postcode.",
      "## Large families, many zones",
      "A big villa may have five or more units. Without labels, a complaint about one bedroom can send a technician to the wrong hatch. Label each thermostat and panel with matching numbers during the first visit. Record the service date of each unit. Over a year this shows whether one zone fails repeatedly, which points to a design or duct problem and not to bad luck.",
      "## Pools, terraces and drains",
      "Water on a ceiling below a terrace or pool deck may be a waterproofing failure. Water below a roof duct may be condensation or a blocked drain. These need different trades, so an inspection should identify the source before paint or plaster is renewed. In summer, drain lines that discharge onto hot terraces can dry and clog with growth and dust. Ask for them to be flushed during unit service. If neighbouring plots are being demolished or rebuilt, close outdoor openings and plan an extra filter check when the noisy stage ends.",
      "## When the house is rebuilt or extended",
      "Rebuilding is common along this coast. During a new build or large extension, ask the contractor for duct drawings, unit capacities and access positions before ceilings close. Request photos of every run with its insulation in place. Insist on hatches big enough to service units, not just to pass a hand through. Test airflow room by room before final handover and keep the results. These records cost little during construction and are very hard to create afterwards. If you have just moved into a new house without them, an early inspection while defect cover applies is sensible.",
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
      },
      {
        "q": "Can you inspect a villa that was just completed?",
        "a": "Yes, a check can record visible duct condition, access and airflow concerns with photos, which you can pass to your contractor. It does not replace the designer's commissioning."
      },
      {
        "q": "Why is only the room beside the pool wet?",
        "a": "Open doors, pool humidity and a cold outlet make condensation likely. Waterproofing is the other suspect. Note when it happens and ask for both to be considered."
      },
      {
        "q": "How should we label units in a large villa?",
        "a": "Use simple numbers on each thermostat, hatch and outdoor unit, then keep a list showing which rooms each serves. Staff and family can then report a fault by number. It shortens every future visit and avoids opening the wrong ceiling."
      },
      {
        "q": "Can you work while the family is at home?",
        "a": "Yes, if the work area is closed off and children keep clear of ladders and open hatches. Agree the room order in advance so there is always a comfortable place to sit."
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
      "## Parkside homes from Emaar",
      "Dubai Hills Estate is an Emaar master community with apartments, townhouses and villas around a golf course and Dubai Hills Park, with its own mall. Villa clusters include Sidra, Club Villas, Golf Grove, Fairway Vistas and Parkway Vistas. Many homes are only a few years old, so the typical request is not about worn out ducts. It is about what happened during fit out, or about a room that has never felt quite right.",
      "## Renovating a new villa",
      "Owners often open kitchens, enclose terraces or convert garages soon after moving in. Each change alters the cooling load and may cross a duct. Before work starts, ask for existing outlet positions to be photographed and the plan checked for new supply and return. Ask the contractor to cap open ends daily and keep units off while sanding. Afterwards, compare airflow room by room before final payment, while the contractor is still on site to correct it.",
      "## Communal amenities, private ducts",
      "In apartment buildings, find out whether cooling comes from a district plant billed by meter. A unit that struggles because of a blocked filter or leaking duct can raise consumption, so compare bills month on month with the weather in mind. In villas, note which way each complaint room faces. Large windows towards the park or golf course can take strong sun. Send your cluster name, villa type and completion year, and say whether developer defect cover is still running.",
      "## Your first year in a new home",
      "Keep the handover pack, unit model details and warranty terms together. Change the first filter early, because construction residue often arrives in the first weeks. Walk each room monthly and note drafts, noise or warm spots. Report them to the developer in writing with dates and photos while cover applies, and ask what outside work would affect it. Near the end of the first year, do a full round of every unit and outlet so nothing is left to argue about later. A calm, written record is more useful than a list from memory, and it shows any technician you hire afterwards exactly how the system behaved when new.",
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
      },
      {
        "q": "Should new ducts be cleaned at handover?",
        "a": "Only if inspection shows construction debris or dust. Ask for photos from inside before agreeing. A clean duct does not need cleaning just because the house is new."
      },
      {
        "q": "My top floor hums when the AC starts. Is that normal?",
        "a": "Some start up noise is usual, but a new or growing hum can come from a fan, loose panel or fast air through a small grille. Record it and report it early."
      },
      {
        "q": "Can you inspect during my defect period without affecting cover?",
        "a": "Ask the developer in writing first, because terms differ. A visual check with no opening or alteration is the gentlest option, and you can pass the photos to the developer as your snag evidence."
      },
      {
        "q": "Which rooms should I test after a renovation?",
        "a": "All of them, but begin with those where walls or ceilings changed. Compare each outlet's flow and listen for whistling before the contractor leaves."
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
      "## Lakeside homes completed in the early 2000s",
      "The Springs is one of Emaar's first villa communities, launched in 1999 and completed in phases through the early and middle 2000s. It is part of Emirates Living, with two to four bedroom homes set around lakes and walking paths. Homes of this age have had long service, and many have been upgraded at least once. Ask what was upgraded: a new kitchen and floor tell you nothing about the ducts above.",
      "## What two decades can do",
      "Flexible ducts may have been stretched or squashed during later works. Seals at the plenum can open. Insulation in the roof takes heat every summer and may have thinned or split. Condensate pipes collect years of growth. None of this is certain in your house, which is why photos come before a quotation. Where the findings are poor across several branches, replacing them in one planned visit can cost less than repeated single call outs.",
      "## Selling, buying or renting",
      "If you are buying here, ask for an AC and duct inspection alongside the building survey and run the system during a warm part of the day. Sellers can use dated photos to show what has been renewed. Tenants should record stains and noisy units at handover. Gate access is needed for contractors, so send the community number and street, and say whether the roof or loft is reached from inside or outside.",
      "## A sensible order for an older home",
      "First confirm filters and drains, the cheap items. Second, inspect the unit connections and plenums. Third, follow branches to the rooms with complaints. Fourth, check insulation where ducts cross the roof space. Only then decide between cleaning, repair, new insulation or replacement. This order avoids paying to clean a duct that will be removed next month, or to replace one that only needed a joint sealed. Ask for a price for each step separately, so you can stop when the problem is solved. Keep the findings for the next owner or tenant.",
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
      },
      {
        "q": "Should I replace ducts when I replace the unit?",
        "a": "It is the easiest time to inspect them, since connections are already open. Replace only what is damaged, undersized or poorly insulated, and ask for the reason in writing."
      },
      {
        "q": "Can lake humidity affect my home?",
        "a": "Humidity is high across Dubai in parts of the year. Open doors matter more than the view. If grilles sweat with doors closed, check insulation and drainage."
      },
      {
        "q": "Can you check a house before I sign a tenancy?",
        "a": "We can inspect accessible ducts, outlets and units if the owner or agent allows entry and the power is on. Ask for this early, since gate registration takes time. Photos and notes help you agree repairs before you move in, not argue about them afterwards."
      },
      {
        "q": "The loft is very hot. Does that affect the schedule?",
        "a": "It does. Roof space work is best early in the day during summer. Clear the hatch area the night before and tell us if there is no safe walkway."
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
      "## Larger homes around the lakes",
      "The Meadows belongs to Emaar's Emirates Living development, between The Springs and Emirates Hills off Al Asayel Street, and like The Springs it dates from the turn of the century. Its villas are detached family homes, larger than most in neighbouring streets, with gardens and in many cases a view of water. More floor area means longer ducts, more units and more places for a small fault to hide.",
      "## Long runs and far rooms",
      "Air loses some cooling and pressure on a long journey. The room at the end of a branch is the first to suffer from a loose joint, a kink or missing insulation anywhere along it. Measure temperature at the first and last outlet on the same unit. A large difference suggests heat entering the run. Similar temperatures with weak flow suggest restriction or balance. This simple comparison separates two faults that feel identical to the person in the room.",
      "## Keeping a whole house record",
      "With several units, memory fails quickly. Keep one sheet listing unit, rooms, filter size, last service, last repair and photos. Give a copy to whoever looks after the house when you travel. Gardens bring leaves, pollen and insects, so check openings and outdoor equipment after trimming or storms. For a full inspection, plan it in the cooler months, when rooms can be without cooling for a while and roof spaces are bearable.",
      "## Before you travel for the summer",
      "Large homes left empty need a plan. Ask a caretaker to walk through weekly, run or set cooling as your contractor advises, look at ceilings under each unit and check drains. Replace filters before you go. Close outdoor doors and curtains. Leave hatches accessible and give the caretaker the unit list and our number. Do not switch everything off in a humid month without thinking about mould and odour. On return, stand in each room and compare with your notes. A leak found in a week is a small repair, while one found after two months can mean a new ceiling.",
      "Keeping the dated photos from each visit beside the unit list also makes it easier to see whether a mark or gap is new or was there before.",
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
      },
      {
        "q": "Can one faulty duct affect the whole house?",
        "a": "It affects the rooms served by that unit. With several units, a problem usually stays in one zone, which is why labelled thermostats help so much."
      },
      {
        "q": "Do you give a written finding?",
        "a": "Ask for photos and a short summary per unit when you book. It helps owners, managers and landlords compare and decide."
      },
      {
        "q": "Is one full inspection better than several small visits?",
        "a": "For a large home with several old units, one planned inspection often gives a clearer picture and lets repairs be ranked. If only one room has trouble, start there. Either way, ask for photos so later decisions rest on evidence."
      },
      {
        "q": "Who should be present for approval?",
        "a": "The owner or a named house manager. If you are abroad, say how you want findings sent and who may approve extra work, so nothing stops midway."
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
      "## Towers, townhouses and villas beside the stadium",
      "Dubai Sports City is in Al Hebiah 4 next to Motor City and Dubai Production City, with the international stadium and golf course among its landmarks. Housing ranges from mid rise and high rise apartment blocks to townhouses and villas, built by different developers in different years. Some plots have seen long construction periods. Your building's handover date and developer therefore tell a technician more than the community name.",
      "## Active households",
      "Sand arrives on boots, pads and bags. Damp kit and wet towels add moisture and smell, especially if dried indoors with windows closed. Give equipment a ventilated place away from the return grille. If an odour is strongest near that corner, move the source for a week before assuming the duct is to blame.",
      "## Fitness studios and academies",
      "Training spaces have sudden crowds and heavy breathing and sweating, so humidity rises quickly. A system sized for a quiet retail unit may cool the air without drying it, leaving mirrors fogged and grilles dripping. Cleaning helps only if deposits are present. The lasting answer may involve fresh air, extraction, longer run times or added capacity, which should be assessed honestly. Record attendance at the times of complaint. For apartment owners, check whether your building requires a permit for work above the ceiling and which hours apply.",
      "## For landlords with studios and one bedrooms",
      "Small units that change tenants often deserve a simple routine. At each changeover, change or wash the filter, run cooling, check the drain and photograph the grilles. Note any smell before cleaning sprays are used. Put filter dates in the tenancy file. If two flats on the same stack report the same fault, ask building management about shared systems before paying twice. Group inspections across your units on one day to make access easier. Tell tenants to report drips at once, because a small patch ignored through August can spread into the flat below and become a much larger cost.",
      "For a townhouse, also note whether the upper floor behaves differently from the ground floor at the same hour, and include that in your message.",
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
      },
      {
        "q": "Do nearby construction plots affect ducts?",
        "a": "Dust can reach return openings and filters. Keep windows shut during heavy works and check filters more often. Clean ducts only if a deposit is found."
      },
      {
        "q": "Can you work around a gym's opening hours?",
        "a": "Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. A slot outside classes can be requested if your building allows it. Arrange any permit first."
      },
      {
        "q": "My flat gets dusty even with windows closed. What next?",
        "a": "Look at the filter fit and the return opening first, then the main door gap. If the dust returns quickly after those are fixed, ask for the return duct and ceiling space near the unit to be inspected for open joints."
      },
      {
        "q": "Can a townhouse owner book only an inspection?",
        "a": "Yes. An inspection with photos can come before any decision. You can then choose cleaning, repair, insulation or no work at all, according to what is found."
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
      "## Uptown apartments and Green Community homes",
      "Union Properties launched Motor City in 2004 around the Dubai Autodrome. Uptown Motor City is mostly low rise apartment buildings with cafes and shops beneath, from studios upwards. Green Community is a gated pocket of villas, townhouses and bungalows with mature planting and lakes. A visit to one is quite unlike a visit to the other, so say which side you are on.",
      "## Uptown flats",
      "Buildings with several tenancies behind them may have access panels painted shut and filters of the wrong size held in with tape. Check these two things first. Where a flat sits above a food outlet, note whether smells arrive with the fan and at what time, since that helps trace a shared void. Ask building management for work hours and lift protection.",
      "## Green Community houses",
      "Trees and lawns are pleasant and also shed. Roof or ground equipment near planting can collect leaves, and irrigation spray on outdoor metal speeds corrosion. Keep a clear space around units. Indoors, long branches to end bedrooms are the usual weak point. Many families keep pets here, and a return grille at floor or sofa height collects hair quickly, so vacuum it weekly. When a room stays warm after that and after a filter change, book an inspection of the branch and damper.",
      "## Separating noise from faults",
      "Near an active autodrome and roads, some noise comes from outside. Close windows and switch the AC off, then on. A sound that only appears with the fan is inside your system. Whistling often means air forced through a narrow gap or dirty filter. Rattling suggests a loose panel or damper. A thud at start can be thin duct metal flexing. Record a short video showing the grille and fan speed. This saves a technician from waiting for a sound that may not repeat during the visit and helps tell whether repair, cleaning or balancing is the sensible next step.",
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
        "a": "Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. Request a time when booking; building rules decide what is allowed."
      },
      {
        "q": "Do you cover both Uptown and Green Community?",
        "a": "Yes, both are within the Motor City area we serve. Give the building or community name and unit number."
      },
      {
        "q": "Is pet hair a reason to clean ducts?",
        "a": "Mostly it is a reason to clean filters and return grilles often. If hair has passed the filter into the return duct, inspection can confirm it."
      },
      {
        "q": "Should Uptown residents tell building management before a duct visit?",
        "a": "It is wise to. Many apartment buildings expect notice for contractors, especially if a ladder or vacuum machine comes through the lobby. Ask about permitted hours, lift padding and where the van may stop. If your flat is rented, tell the owner as well, so that any repair found during the visit can be approved without a second trip."
      },
      {
        "q": "What should Green Community owners photograph first?",
        "a": "Start with each outdoor or roof unit, then every indoor hatch and one outlet per room. Add a picture of any stain and of the filter. Label them by room. With that set, we can suggest which unit to inspect first and whether planting, water spray or a long branch is the likelier cause."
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
      "## Golf course living further inland",
      "DAMAC Hills sits inland near Arabian Ranches and Motor City, a community of villas, townhouses and apartment buildings around a golf course, with open land in several directions. Distance from the coast does not remove humidity, but blown sand is the more obvious daily problem. It settles on door tracks, window sills and outdoor equipment, then travels indoors.",
      "## Sand control before duct work",
      "Good seals cost little. Check brush strips on doors, keep sliding tracks clean and shut openings during windy spells. Make sure the filter fills its frame with no gap at the edges. After a sandstorm, wipe grilles and look at the filter before running the system hard. If sand appears inside the supply outlets and not just around the room, something is letting it into the duct side, often a gap at the return or plenum.",
      "## Rental turnover",
      "Many homes are let. A move in check of each outlet, filter and ceiling takes a quarter of an hour and prevents later argument. Landlords abroad should ask for the same pictures at each renewal. Where cooling is individual to the villa, confirm who holds the service contract and when the last visit was. Gate registration, vehicle plate and visit time are usually requested, so ask your security desk what they need and pass it to us when booking.",
      "## After a dust storm",
      "Wait until the wind settles. Vacuum door tracks and window sills first, so the AC does not pull loose sand back through the house. Check the filter and replace it if it is caked. From a safe position, look for sand piled around outdoor equipment and ask for it to be cleared during service. Run the system and watch the outlets with a torch for a minute. A short puff of dust can happen, but a steady stream means something needs looking at. Note the date. Repeated sand after every windy day points to a gap on the return side or a filter that does not seal.",
      "If you are away for part of the year, ask a neighbour or caretaker to check the filter and ceilings after strong winds and send you photos.",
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
      },
      {
        "q": "Will duct cleaning stop sand coming in?",
        "a": "No. Cleaning removes what has settled. Stopping it needs sealed doors, a well fitted filter and tight return joints."
      },
      {
        "q": "How do you book a visit this far out?",
        "a": "Message us with your cluster, villa or building number, photos and preferred day. We confirm the time and ask you to arrange gate entry."
      },
      {
        "q": "Do apartments at DAMAC Hills have the same sand problem as villas?",
        "a": "Balconies and doors still let sand in, especially on open sides, but apartment duct runs are shorter. Check the filter fit and door seals first. Then look at whether dust returns to the grilles after a filter change before booking duct cleaning."
      },
      {
        "q": "Should outdoor equipment be covered during a storm?",
        "a": "Do not wrap a running unit, as that blocks airflow and can damage it. Ask your service company what protection suits your model, and clear loose sand once the weather settles."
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
      "## Nshama's low rise community on Al Qudra Road",
      "Town Square is a master planned community by Nshama along Al Qudra Road, with apartment buildings and townhouses around parks, and new phases still being added. Addresses include Zahra, Safi, Noor, Naseem, Hayat and Reem. Homes handed over in different years sit side by side, so one neighbour may be under developer cover while another is well past it.",
      "## Living next to the next phase",
      "While new blocks go up, grit is part of life. Close windows during earthworks, change filters more often and wipe the return grille weekly. Do not rush to clean ducts while heavy work continues next door unless there is a clear deposit, since timing the clean after the dusty stage gives a longer benefit.",
      "## Compact apartments",
      "Many flats are studios and one or two bedroom homes with a short duct system. Furniture can easily cover a low return or the space under the access panel. Plan room arrangement with both in mind. Bedroom doors closed overnight may leave the room without a way for air to return, causing a warm, stuffy morning. Test with the door slightly open before reporting a duct fault. For townhouses, record upstairs and downstairs comfort separately and at the same hour. Because the drive from central Dubai is longer, send pictures, cluster name and preferred day together so the visit is well prepared.",
      "## Looking after a first home",
      "Many Town Square households are in their first owned or rented flat, so start with basics. Find the filter and learn its size. Set a phone reminder. Know where the isolator switch is. Look at the ceiling near the hallway panel once a month. If something changes, such as a new smell, weak flow or water, photograph it before doing anything. Do not remove duct insulation or poke inside openings. Keep the handover papers and any service receipt in one folder. These habits make you a much harder customer to oversell to, because you can show what changed and when.",
      "A short note of the date, the room and what you saw is enough, and it helps the technician decide which part of the short duct run to open first.",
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
      },
      {
        "q": "Is annual duct cleaning required for a new flat?",
        "a": "No fixed rule applies to every home. Inspect when there are signs or after dusty works, and clean if a deposit is seen."
      },
      {
        "q": "Can you help if the developer's cover has ended?",
        "a": "Yes, for duct inspection, cleaning and repair. Share any past defect reports so we know what was already attempted."
      },
      {
        "q": "Do townhouses in Town Square need a different check from apartments?",
        "a": "Usually. A townhouse has two floors and longer branches, so both levels should be tested and the roof space reached if possible. An apartment normally has a short run beside one hatch. Tell us which you live in, the cluster name and whether upstairs and downstairs feel different."
      },
      {
        "q": "What can I do while waiting for the visit?",
        "a": "Change or wash the filter, keep doors and windows closed while cooling and switch off a unit that is leaking. Take dated photos of anything unusual. Avoid sealing grilles with tape, which can hide the fault and strain the system."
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
      "## Nine districts, lower density than JVC",
      "Nakheel planned Jumeirah Village Triangle in nine districts between Al Khail Road and Sheikh Mohammed bin Zayed Road. Villas and townhouses are concentrated in Districts 5, 6, 8 and 9, in Mediterranean and Arabian styles, while apartment buildings are multiplying on other plots. Schools and parks sit inside the community, and streets feel wider and quieter than in neighbouring JVC.",
      "## Upgraded villas",
      "Listings in JVT often describe homes that have been converted, extended or upgraded. A four bedroom layout may now have an added room or an opened ground floor. When you book, list what you know has changed. The technician can then look for tapped branches, capped outlets and returns left in the wrong room. An extension fed by taking air from the nearest duct is a frequent reason for two rooms being weak where there used to be none.",
      "## Roof and ceiling access",
      "Many of these houses have units in roof or ceiling spaces that are tight and very hot in summer. Ask for early morning work between May and September. Make sure the hatch is not inside a locked wardrobe or above a fitted cabinet. If there is no walkable path, say so, since safe access comes before speed. Ask for photos of supports and joints, as you are unlikely to see them yourself.",
      "## Getting quotations you can compare",
      "Ask each company what it will actually do. Which units and how many outlets are included, how the ducts will be checked, what equipment is used, whether photos are given and what counts as extra. Roof access, new hatches and repainting are often left out of a low figure. For an upgraded JVT villa, include the changes you know about so no one prices an old layout. Choose the offer that states its scope, not only the smallest number. Ask how they will protect floors and gardens, and agree the order of rooms if the family stays at home during work.",
      "Ask for the scope in writing before the day, so the family knows which rooms will be affected and roughly in what order the work will happen.",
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
      },
      {
        "q": "Do you give a fixed price on WhatsApp?",
        "a": "Photos allow only an estimate. The final price is decided after a site visit, once we have seen the work, and you approve it before work starts."
      },
      {
        "q": "My extension room has weak air. What is the likely cause?",
        "a": "It may share a branch that was never sized for it. Ask for the takeoff, damper and return to be checked before adding equipment."
      },
      {
        "q": "Will you work in a house where the ceiling has been altered?",
        "a": "Yes, after looking at access. Send photos showing hatches, downlights and any new partitions. If a run is sealed behind fixed gypsum, we explain what can be checked from grilles and what would need an opening, so you can decide whether the disruption is justified."
      },
      {
        "q": "Should I mention pets and gardens?",
        "a": "Please do. Hair, soil and leaves affect filters and outdoor equipment. It also tells the technician to keep pets apart from open hatches and to watch where hoses and ladders go."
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
      "## Five pockets of villa streets",
      "Al Warqa lies south of Mirdif and near Mushrif Park, and is usually described as Al Warqa 1 to 5. It is a low density area with many large standalone villas, some with seven or eight bedrooms, plus apartments in certain parts. Houses of that size often run many units, and some have a separate majlis block with its own system.",
      "## Very large homes",
      "With so many rooms, decide what problem matters most. A list such as majlis weak, two bedrooms dripping and kitchen corridor smelling lets the visit start in the right places. Ask for each unit to be numbered and its filters measured. Buying filters in the correct sizes for the whole house once a season removes the most common cause of weak airflow.",
      "## Guest areas and seasonal use",
      "A majlis may sit closed for days and then receive thirty people. Cool it an hour ahead, and notice any smell at start up, which can come from the drain trap or coil as much as the duct. Bukhoor smoke leaves a film on filters and grilles, so clean them more often where it is used. Where a new annexe has been built, confirm it has its own capacity. Visit timing should respect prayer times and family privacy, so tell us preferred hours and which entrance to use.",
      "## Organising work in a full household",
      "A large home with many family members needs a plan for the day. Agree which areas are done first and which stay private. Give a family member or house manager authority to approve extra work, so the visit does not stall. Protect carpets and majlis seating. Keep one cooled room available for elderly relatives and young children while their zone is off. Ask for each finished unit to be tested before moving to the next. That way, if time runs short, the completed parts are fully closed and working, and the rest can be booked for another day.",
      "A simple written list on the day, ticked off unit by unit, keeps everyone clear about what has been checked and what still remains.",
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
      },
      {
        "q": "We have eight bedrooms. Can it be done in one day?",
        "a": "It depends on the number of units, outlets and access. Some homes need more than one visit. A unit count and photos give a realistic plan."
      },
      {
        "q": "Does bukhoor require duct cleaning?",
        "a": "Regular use can leave residue on filters and grilles. Clean those often. Inspect ducts if smell or staining continues."
      },
      {
        "q": "Can you inspect only the majlis system?",
        "a": "Yes. If the complaint is limited to the majlis, inspection can focus on that unit and its branches. Say whether it is a separate block, where its hatch is and when it is free. We will mention anything obvious elsewhere if you ask, but we will not open other units without your agreement."
      },
      {
        "q": "What if one bedroom is far from the unit?",
        "a": "Far rooms suffer first from leaks, kinks and thin insulation along the way. Compare its outlet with the one nearest the unit on the same system, note the difference in strength and temperature feel, and share that with us before the visit."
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
      "Parking is scarce, so give loading and visitor parking details. Offices can request early evening work. Hotel apartment operators should group vacant units on the same day.",
      "## More than ninety five towers in a compact strip",
      "Barsha Heights, still widely called Tecom, lies off Hessa Street next to Dubai Internet City and Media City. It is made of apartment, hotel apartment and office towers, with no villas, and Dubai Internet City metro station is the nearest. Density shapes every visit: loading space is limited, lifts are shared and management offices keep close control of contractors.",
      "## Hotel apartments",
      "Units that turn over weekly get little attention to filters unless it is on the housekeeping list. Guests report noise and smell before anything else. Train staff to note which fan speed makes a whistle and whether a smell fades after ten minutes. Keep spare filters on site. Plan duct inspections in quieter months and record results by room, so repeated faults on one floor or stack become visible.",
      "## Offices near the metro",
      "Small companies often take fitted suites and add glass rooms. Check the diffuser layout against the new plan, particularly in corner rooms with two glazed sides. Ask the landlord which parts of the system belong to the building and which to your lease, especially dampers and branches beyond the fan coil. Early evening work may be possible with a permit, so apply a few days ahead. Include the tower, floor, suite number and parking instructions in your message so time is not lost at reception.",
      "## For building and facility managers",
      "Where many units share one team's attention, consistency helps. Set a filter interval, a drain flush round before summer and a simple fault log by floor and stack. Ask contractors to record what they found, not just that a job was closed. Review repeat calls monthly. Two complaints from the same riser may reveal a shared cause that single visits miss. Plan noisy work outside check in peaks and give residents notice. Keep spare grilles and panel keys on site. A short record per unit also supports fair answers when a resident and owner disagree about who should pay.",
      "Share the log with any new contractor, so that earlier findings are not lost and the same ceiling is not opened again for the same question.",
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
      },
      {
        "q": "Can you quote for many units at once?",
        "a": "Yes. Send the number of units, system types and access rules. A sample inspection is a sensible first step before a building wide figure."
      },
      {
        "q": "Do hotel apartments need out of hours work?",
        "a": "Guests can make day work difficult. Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available. Visits need your permit and a staff member present."
      },
      {
        "q": "Can residents book directly, or must the building do it?",
        "a": "Residents can message us, but work on shared parts needs the building's agreement. Check whether your ducts and fan coil belong to the unit or to the tower's system. Ask management for the contractor procedure and send it with your request, so the visit is not stopped at reception."
      },
      {
        "q": "What should a small office record before calling?",
        "a": "Note which rooms are warm, at what time, how many people are in them and when partitions were last changed. Add photos of outlets and ceiling marks. This turns a general complaint into something that can be tested outlet by outlet."
      }
    ]
  }
};
