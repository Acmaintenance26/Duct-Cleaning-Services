/** Estimated market ranges from published Dubai price guides (checked December 2026). Not fixed prices. */
export const PRICE_NOTE =
  "These are estimated prices, not fixed prices. They are based on published Dubai market rates checked in December 2026. Final prices are decided after a site visit, once we have seen the work. You then receive a written quotation.";

export const PRICE_ROWS: { service: string; property: string; price: string }[] = [
  { service: "Duct cleaning", property: "Studio or 1 bedroom apartment", price: "AED 300 – 600" },
  { service: "Duct cleaning", property: "2 to 3 bedroom apartment", price: "AED 500 – 900" },
  { service: "Duct cleaning", property: "3 to 4 bedroom villa", price: "AED 900 – 1,800" },
  { service: "Duct cleaning", property: "Villa with 5 or more bedrooms", price: "AED 1,800 – 2,800" },
  { service: "Duct sanitisation (add-on)", property: "Per property", price: "AED 200 – 500 extra" },
  { service: "Duct modification", property: "Per linear metre", price: "AED 180 – 420" },
  { service: "Grille or diffuser relocation", property: "Each", price: "AED 450 – 1,200" },
  { service: "New villa ductwork installation", property: "Per villa", price: "AED 9,000 – 38,000" },
  { service: "Inspection, maintenance, repair, insulation, offices and shops", property: "Depends on the system", price: "On quotation" },
];
