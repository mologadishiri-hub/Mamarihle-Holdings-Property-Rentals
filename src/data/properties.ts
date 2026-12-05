export type LocationSlug = "white-city" | "vusmuz" | "mhluzi";

export type AvailabilityStatus = "available" | "occupied";

export interface PropertyLocation {
  slug: LocationSlug;
  name: string;
  summary: string;
  generalAreaNote: string;
  indicativeRange: string;
}

export interface RoomListing {
  id: string;
  title: string;
  locationSlug: LocationSlug;
  locationName: string;
  monthlyRentZar: number;
  occupancy: "Single individual" | "Couple" | "Single individual or couple";
  availability: AvailabilityStatus;
  description: string;
  facilities: string[];
  facilitiesNote: string;
  isSample: true;
}

export interface BusinessContactConfig {
  phoneDisplay: string | null;
  altPhoneDisplay: string | null;
  whatsappNumber: string | null;
  email: string | null;
  officeHours: string;
}

/** Official Mamarihle Holdings contact details. */
export const BUSINESS_CONTACT: BusinessContactConfig = {
  phoneDisplay: "+27 83 441 8192",
  altPhoneDisplay: "+27 83 761 4882",
  whatsappNumber: "27834418192",
  email: "ngwwan.matabane@gmail.com",
  officeHours: "Enquiries welcome daily via phone, WhatsApp, or email",
};

/** Add additional locations here as Mamarihle Holdings expands. */
export const PROPERTY_LOCATIONS: PropertyLocation[] = [
  {
    slug: "white-city",
    name: "White City",
    summary:
      "Well-kept residential rooms suited to single working individuals and couples seeking practical, affordable monthly accommodation.",
    generalAreaNote: "General area: White City (exact street address shared on confirmed viewing).",
    indicativeRange: "R700 – R2,500 / month (indicative)",
  },
  {
    slug: "vusmuz",
    name: "Vusmuz",
    summary:
      "Quiet, accessible rental accommodation offering straightforward living spaces for individuals and couples relocating to the area.",
    generalAreaNote: "General area: Vusmuz (exact street address shared on confirmed viewing).",
    indicativeRange: "R700 – R2,500 / month (indicative)",
  },
  {
    slug: "mhluzi",
    name: "Mhluzi",
    summary:
      "Affordable residential accommodation designed for comfortable everyday living with clear, transparent monthly rental terms.",
    generalAreaNote: "General area: Mhluzi (exact street address shared on confirmed viewing).",
    indicativeRange: "R700 – R2,500 / month (indicative)",
  },
];

/**
 * Sample listings structured for easy updates when rooms become available or occupied.
 * Replace sample details when genuine room information is supplied.
 */
export const ROOM_LISTINGS: RoomListing[] = [
  {
    id: "wc-sample-01",
    title: "Standard Single Room — Sample A",
    locationSlug: "white-city",
    locationName: "White City",
    monthlyRentZar: 950,
    occupancy: "Single individual",
    availability: "available",
    description:
      "Sample listing: Compact, tidy residential room suitable for a single working tenant looking for affordable monthly accommodation.",
    facilities: ["Shared bathroom & toilet", "Secure yard access", "Tiled flooring"],
    facilitiesNote: "Does not include a private kitchenette or built-in wardrobe.",
    isSample: true,
  },
  {
    id: "wc-sample-02",
    title: "Spacious Couple Room — Sample B",
    locationSlug: "white-city",
    locationName: "White City",
    monthlyRentZar: 1850,
    occupancy: "Single individual or couple",
    availability: "available",
    description:
      "Sample listing: Larger residential room suited to a couple or individual requiring extra living space and private washing facilities.",
    facilities: ["Private shower & toilet", "Kitchenette sink counter", "Secure yard access"],
    facilitiesNote: "Wardrobe not assumed; confirm current fittings during viewing.",
    isSample: true,
  },
  {
    id: "vm-sample-01",
    title: "Essential Single Room — Sample A",
    locationSlug: "vusmuz",
    locationName: "Vusmuz",
    monthlyRentZar: 800,
    occupancy: "Single individual",
    availability: "available",
    description:
      "Sample listing: Budget-friendly single room providing clean, straightforward accommodation in the Vusmuz area.",
    facilities: ["Shared toilet & shower", "Prepaid electricity meter", "Walled perimeter"],
    facilitiesNote: "Unfurnished room; no kitchenette or wardrobe included.",
    isSample: true,
  },
  {
    id: "vm-sample-02",
    title: "Self-Contained Room — Sample B",
    locationSlug: "vusmuz",
    locationName: "Vusmuz",
    monthlyRentZar: 2200,
    occupancy: "Couple",
    availability: "occupied",
    description:
      "Sample listing: Well-proportioned room for a couple with private ablutions and practical everyday convenience.",
    facilities: ["Private shower & toilet", "Built-in wardrobe", "Kitchenette prep area", "Secure gate"],
    facilitiesNote: "Listed as occupied for sample demonstration; enquire for upcoming availability.",
    isSample: true,
  },
  {
    id: "mh-sample-01",
    title: "Comfortable Single Room — Sample A",
    locationSlug: "mhluzi",
    locationName: "Mhluzi",
    monthlyRentZar: 1200,
    occupancy: "Single individual",
    availability: "available",
    description:
      "Sample listing: Neat single-occupancy room in Mhluzi suited to working professionals seeking reliable monthly accommodation.",
    facilities: ["Shared shower & toilet", "Built-in wardrobe", "Secure yard access"],
    facilitiesNote: "No private kitchenette; confirm exact room fittings on viewing.",
    isSample: true,
  },
  {
    id: "mh-sample-02",
    title: "Deluxe Couple Suite — Sample B",
    locationSlug: "mhluzi",
    locationName: "Mhluzi",
    monthlyRentZar: 2450,
    occupancy: "Single individual or couple",
    availability: "available",
    description:
      "Sample listing: Generous room offering private bathroom facilities and a dedicated kitchen counter for independent living.",
    facilities: ["Private shower & toilet", "Kitchenette with sink", "Built-in wardrobe", "Prepaid electricity"],
    facilitiesNote: "Sample pricing within the R700–R2,500 indicative range.",
    isSample: true,
  },
];

export function formatRand(amount: number): string {
  return `R${amount.toLocaleString("en-ZA")}`;
}

export function getRoomsByLocation(slug: LocationSlug): RoomListing[] {
  return ROOM_LISTINGS.filter((room) => room.locationSlug === slug);
}