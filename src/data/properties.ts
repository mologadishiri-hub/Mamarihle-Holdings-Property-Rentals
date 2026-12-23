export type LocationSlug = "white-city" | "vusimuzi" | "mhluzi";

export type AvailabilityStatus = "available" | "occupied" | "unconfirmed";

/** Confirmed monthly rental band for a location, in South African Rand. */
export interface PriceBand {
  minZar: number;
  maxZar: number;
}

export interface PropertyLocation {
  slug: LocationSlug;
  name: string;
  summary: string;
  generalAreaNote: string;
  indicativeRange: string;
  /** Monthly rental band confirmed for this location. */
  priceBand: PriceBand;
  /** Facilities confirmed for every room at this location (empty when not yet supplied). */
  standardFacilities: string[];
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
  /** True when the facilities below are confirmed for this room by Mamarihle Holdings. */
  facilitiesConfirmed: boolean;
}

export interface BusinessContactConfig {
  phoneDisplay: string | null;
  altPhoneDisplay: string | null;
  whatsappNumber: string | null;
  email: string | null;
  officeHours: string;
}

export interface RentalProcessStep {
  step: number;
  title: string;
  description: string;
}

/** Mamarihle Holdings 5-step process from viewing to key handover (no online card payments). */
export const RENTAL_PROCESS_STEPS: RentalProcessStep[] = [
  {
    step: 1,
    title: "Book a Room Viewing",
    description:
      "Request a viewing appointment for your preferred location. The exact street address is shared privately once your viewing is confirmed.",
  },
  {
    step: 2,
    title: "Send a Copy of Your ID",
    description:
      "Once you have viewed the room and confirmed you are interested, send a copy of your ID to Mamarihle Holdings.",
  },
  {
    step: 3,
    title: "Receive & Sign Lease Agreement",
    description:
      "We draft your rental lease agreement and send it to you. Review, sign, and send the signed lease back to us.",
  },
  {
    step: 4,
    title: "Pay via Bank Transfer",
    description:
      "Once we receive your signed lease agreement, we share our bank details so you can make payment directly.",
  },
  {
    step: 5,
    title: "Receive Your Keys",
    description:
      "Once payment is confirmed, your keys are handed over and you are ready to move into your new home.",
  },
];

/** Official Mamarihle Holdings contact details. */
export const BUSINESS_CONTACT: BusinessContactConfig = {
  phoneDisplay: "+27 83 441 8192",
  altPhoneDisplay: "+27 83 761 4882",
  whatsappNumber: "27834418192",
  email: "ngwana.matabane24@gmail.com",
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
    indicativeRange: "R1,600 – R2,400 / month",
    priceBand: { minZar: 1600, maxZar: 2400 },
    standardFacilities: [],
  },
  {
    slug: "vusimuzi",
    name: "Vusimuzi",
    summary:
      "Quiet, accessible rental accommodation offering straightforward living spaces for individuals and couples relocating to the area.",
    generalAreaNote: "General area: Vusimuzi (exact street address shared on confirmed viewing).",
    indicativeRange: "R1,200 – R1,400 / month",
    priceBand: { minZar: 1200, maxZar: 1400 },
    standardFacilities: [],
  },
  {
    slug: "mhluzi",
    name: "Mhluzi",
    summary:
      "Comfortable residential rooms for everyday living — every Mhluzi room includes a private shower, toilet, built-in wardrobe, and kitchenette.",
    generalAreaNote: "General area: Mhluzi (exact street address shared on confirmed viewing).",
    indicativeRange: "R2,400 – R2,500 / month",
    priceBand: { minZar: 2400, maxZar: 2500 },
    standardFacilities: [
      "Private shower",
      "Private toilet",
      "Built-in wardrobe",
      "Kitchenette",
    ],
  },
];

/**
 * Room listings: monthly rentals sit inside each location's confirmed price band.
 * Mhluzi facilities are confirmed for every room; facilities at the other two
 * locations stay indicative until confirmed per room. Availability remains
 * unconfirmed until verified directly on enquiry.
 */
export const ROOM_LISTINGS: RoomListing[] = [
  {
    id: "wc-room-01",
    title: "Standard Single Room",
    locationSlug: "white-city",
    locationName: "White City",
    monthlyRentZar: 1600,
    occupancy: "Single individual",
    availability: "unconfirmed",
    description:
      "Compact, tidy residential room suitable for a single working tenant looking for affordable monthly accommodation in White City.",
    facilities: ["Shared bathroom & toilet", "Secure yard access", "Tiled flooring"],
    facilitiesNote: "Indicative facilities — exact room fittings confirmed during viewing.",
    facilitiesConfirmed: false,
  },
  {
    id: "wc-room-02",
    title: "Spacious Couple Room",
    locationSlug: "white-city",
    locationName: "White City",
    monthlyRentZar: 2400,
    occupancy: "Single individual or couple",
    availability: "unconfirmed",
    description:
      "Larger residential room suited to a couple or individual requiring extra living space in White City.",
    facilities: ["Private shower & toilet", "Kitchenette sink counter", "Secure yard access"],
    facilitiesNote: "Indicative facilities — exact room fittings confirmed during viewing.",
    facilitiesConfirmed: false,
  },
  {
    id: "vm-room-01",
    title: "Essential Single Room",
    locationSlug: "vusimuzi",
    locationName: "Vusimuzi",
    monthlyRentZar: 1200,
    occupancy: "Single individual",
    availability: "unconfirmed",
    description:
      "Budget-friendly single room providing clean, straightforward accommodation in the Vusimuzi area.",
    facilities: ["Shared toilet & shower", "Prepaid electricity meter", "Walled perimeter"],
    facilitiesNote: "Indicative facilities — exact room fittings confirmed during viewing.",
    facilitiesConfirmed: false,
  },
  {
    id: "vm-room-02",
    title: "Self-Contained Room",
    locationSlug: "vusimuzi",
    locationName: "Vusimuzi",
    monthlyRentZar: 1400,
    occupancy: "Couple",
    availability: "unconfirmed",
    description:
      "Well-proportioned room for a couple with private ablutions and practical everyday convenience in Vusimuzi.",
    facilities: ["Private shower & toilet", "Built-in wardrobe", "Kitchenette prep area", "Secure gate"],
    facilitiesNote:
      "Indicative facilities — exact room fittings confirmed during viewing.",
    facilitiesConfirmed: false,
  },
  {
    id: "mh-room-01",
    title: "Comfortable Single Room",
    locationSlug: "mhluzi",
    locationName: "Mhluzi",
    monthlyRentZar: 2400,
    occupancy: "Single individual",
    availability: "unconfirmed",
    description:
      "Neat single-occupancy room in Mhluzi suited to working professionals seeking reliable monthly accommodation.",
    facilities: ["Private shower", "Private toilet", "Built-in wardrobe", "Kitchenette"],
    facilitiesNote: "Facilities confirmed for all Mhluzi rooms; monthly rentals R2,400 – R2,500.",
    facilitiesConfirmed: true,
  },
  {
    id: "mh-room-02",
    title: "Deluxe Couple Room",
    locationSlug: "mhluzi",
    locationName: "Mhluzi",
    monthlyRentZar: 2500,
    occupancy: "Single individual or couple",
    availability: "unconfirmed",
    description:
      "Generous Mhluzi room offering independent living with private ablutions and a dedicated kitchenette.",
    facilities: ["Private shower", "Private toilet", "Built-in wardrobe", "Kitchenette"],
    facilitiesNote: "Facilities confirmed for all Mhluzi rooms; monthly rentals R2,400 – R2,500.",
    facilitiesConfirmed: true,
  },
];

export function formatRand(amount: number): string {
  return `R${amount.toLocaleString("en-ZA")}`;
}

export function getRoomsByLocation(slug: LocationSlug): RoomListing[] {
  return ROOM_LISTINGS.filter((room) => room.locationSlug === slug);
}

/** Lowest and highest monthly rental published across all locations. */
export function getOverallRentRange(): PriceBand {
  return {
    minZar: Math.min(...PROPERTY_LOCATIONS.map((loc) => loc.priceBand.minZar)),
    maxZar: Math.max(...PROPERTY_LOCATIONS.map((loc) => loc.priceBand.maxZar)),
  };
}

/** Standard WhatsApp click-to-chat URL with encoded enquiry message. */
export function buildWhatsAppUrl(message: string): string | null {
  if (!BUSINESS_CONTACT.whatsappNumber) return null;
  const digits = BUSINESS_CONTACT.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
