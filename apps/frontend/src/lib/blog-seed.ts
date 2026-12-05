/** Helpful starter articles that answer the questions customers ask. No prices, no claims about the company's results. */
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  body: string[]; // paragraphs, "## " prefix = subheading
  publishedAt: string;
}

export const SEED_POSTS: Post[] = [
  {
    slug: "what-is-duct-cleaning",
    title: "What is duct cleaning and does your Dubai property need it?",
    excerpt: "A plain explanation of what duct cleaning is, what it involves and when an inspection makes sense.",
    publishedAt: "2026-12-01",
    body: [
      "Duct cleaning is the removal of dust and debris from the inside of the ducts that carry cooled air from an air conditioning unit to the rooms of a building.",
      "## Why dust builds up",
      "Air moving through a duct system carries fine dust. Some settles on the duct walls, especially around bends, dampers and vents. Dubai's dusty climate, construction nearby and heavy year-round AC use all affect how quickly this happens.",
      "## What the work involves",
      "A technician inspects the system, opens access points, uses brushes or air tools to loosen the build-up, and a vacuum unit draws the loosened dust out of the system. Afterwards the ducts are checked again. The exact method depends on the duct design and the site.",
      "## Do you need it?",
      "The best way to find out is an inspection. If you notice dust blowing from vents, a musty smell, or you have recently moved into a property or finished renovation work, ask for the ducts to be looked at.",
    ],
  },
  {
    slug: "ac-cleaning-vs-duct-cleaning",
    title: "AC cleaning vs duct cleaning: what is the difference?",
    excerpt: "They are different jobs. Here is what each one covers and why many properties benefit from both.",
    publishedAt: "2026-12-02",
    body: [
      "AC servicing and duct cleaning are often confused, but they clean different parts of the system.",
      "## AC cleaning and servicing",
      "This covers the AC unit itself: filters, coils, drain and the parts that cool the air. It keeps the unit running well.",
      "## Duct cleaning",
      "This covers the ducts, the pipework that carries air to your rooms. It applies to ducted and central systems. Wall-mounted split units do not have ducts to clean.",
      "## Which do you need?",
      "If your system is ducted, regular unit servicing and an occasional duct inspection work well together. If you are unsure what type of system you have, we can tell you when we inspect.",
    ],
  },
  {
    slug: "how-often-should-ducts-be-cleaned",
    title: "How often should air ducts be cleaned?",
    excerpt: "There is no single schedule. These are the factors that decide how often your ducts need attention.",
    publishedAt: "2026-12-03",
    body: [
      "No fixed interval suits every building. How quickly ducts collect dust depends on several things.",
      "## Factors that matter",
      "The age and condition of the system, whether filters are changed on time, how many people live or work in the space, nearby construction, pets, and how often the AC runs.",
      "## A practical approach",
      "Instead of cleaning on a calendar, have the system inspected. An inspection shows the actual condition so you can decide whether cleaning is needed now or can wait.",
    ],
  },
  {
    slug: "how-professional-duct-cleaning-works",
    title: "How professional duct cleaning works, step by step",
    excerpt: "From the first inspection to the final check, here is what a typical visit looks like.",
    publishedAt: "2026-12-04",
    body: [
      "Procedures vary with duct design and site conditions, but a typical job follows these stages.",
      "## 1. Inspection",
      "The technician looks inside the ducts, often with a camera, to see the condition and plan the work.",
      "## 2. Preparation",
      "Access panels are opened and floors and furnishings near the work are protected.",
      "## 3. Cleaning",
      "A vacuum unit creates negative pressure so dust is drawn out of the system while brushes loosen build-up from the duct walls.",
      "## 4. Filter check and final inspection",
      "The filter is inspected, the ducts are checked again and the technician explains what was found.",
      "You can see this process in our interactive 3D walkthrough.",
    ],
  },
  {
    slug: "duct-cleaning-cost-dubai",
    title: "What affects the cost of duct cleaning in Dubai?",
    excerpt: "Prices depend on your system, not a flat rate. Here is what we look at when we prepare a quotation.",
    publishedAt: "2026-12-05",
    body: [
      "Duct cleaning is not priced the same way for every property, so be cautious of a single flat price quoted without any details.",
      "## What affects the price",
      "The type of property (apartment, villa, office), the size of the duct system, the number of vents and ducts, how accessible the ducts are, and whether extra services are needed.",
      "## How to get an accurate figure",
      "Tell us your property type, the number of AC outlets and your location, or let us inspect. We then give you a customised quotation. Our website estimator only gives an estimate and is clearly labelled as one.",
    ],
  },
];
