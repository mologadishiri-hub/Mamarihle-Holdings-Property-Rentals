export interface PolicySection {
  id: string;
  number: number;
  title: string;
  summary: string;
  legislationNote?: string;
  points: string[];
  reviewNote: string;
}

/**
 * Draft website and rental policy framework for Mamarihle Holdings.
 * No deposit amounts, notice periods, payment dates, penalties, registration numbers,
 * or unverified legal obligations are invented. All operational terms remain subject
 * to confirmation by the business owner, independent South African legal review,
 * and the signed written rental lease agreement.
 */
export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: "privacy-policy",
    number: 1,
    title: "Privacy Policy",
    summary:
      "Explains how Mamarihle Holdings collects, uses, stores, and protects personal information submitted through this website in line with the Protection of Personal Information Act, 2013 (POPIA).",
    legislationNote: "Prepared with reference to POPIA (Act 4 of 2013).",
    points: [
      "Information collected on the viewing enquiry form is limited to what is reasonably needed to respond to your enquiry and arrange a viewing: full name, email address, contact number, preferred contact method, preferred location, room type, occupancy type, preferred viewing date and time, optional expected move-in date, and any optional message you choose to include.",
      "Do not submit identity documents, banking details, payslips, or financial statements through this website. Any verification documents are only requested directly by Mamarihle Holdings after you have viewed a room and decided to apply.",
      "Your personal information is used solely to communicate regarding viewing appointments, accommodation availability, and subsequent rental enquiries, and is not sold to third parties.",
      "You may request access to, correction of, or deletion of your enquiry details by contacting Mamarihle Holdings directly using the official contact details on this website.",
    ],
    reviewNote:
      "Draft wording — Information Officer details, formal data-retention periods, and PAIA manual references require confirmation by the business owner and South African legal review.",
  },
  {
    id: "website-terms",
    number: 2,
    title: "Website Terms and Conditions",
    summary:
      "Governs general use of the Mamarihle Holdings website and clarifies the status of online listings and information.",
    legislationNote:
      "Prepared with reference to the Consumer Protection Act (Act 68 of 2008), where applicable.",
    points: [
      "Room listings, indicative descriptions, and monthly rental ranges published on this website are provided for general information and enquiry purposes and do not constitute a binding lease offer.",
      "Availability is not guaranteed until confirmed directly by Mamarihle Holdings. Final room fittings, monthly rent, and occupancy terms are confirmed during viewing and recorded in a written lease agreement.",
      "Website content, branding, and the Mamarihle Holdings logo may not be copied or reused for commercial purposes without prior permission.",
      "This website links to external services such as WhatsApp for convenience; use of third-party platforms is governed by those providers' own terms and privacy policies.",
    ],
    reviewNote:
      "Draft wording — business registration details (if applicable) and full website terms should be confirmed by the business owner and reviewed by a South African legal practitioner.",
  },
  {
    id: "viewing-booking-policy",
    number: 3,
    title: "Viewing and Booking Policy",
    summary:
      "Outlines how room viewing appointments are requested, confirmed, and conducted across White City, Vusimuzi, and Mhluzi.",
    points: [
      "Submitting the online viewing enquiry form submits a request only — an appointment is not confirmed until Mamarihle Holdings contacts you directly to confirm the date, time, and availability.",
      "For the privacy and safety of current residents, exact street addresses are not published online and are shared privately once your viewing appointment is confirmed.",
      "No upfront payment is required to request or attend a room viewing.",
      "If you need to reschedule or cancel a confirmed viewing, please notify Mamarihle Holdings as early as possible by phone, WhatsApp, or email.",
    ],
    reviewNote:
      "Draft wording — any specific viewing hours, rescheduling timeframes, or appointment rules should be confirmed by the business owner.",
  },
  {
    id: "rental-application-policy",
    number: 4,
    title: "Rental Application and Tenant Screening Policy",
    summary:
      "Describes the step-by-step process followed after a prospective tenant views a room and chooses to apply.",
    legislationNote:
      "Prepared with reference to the Rental Housing Act (Act 50 of 1999) and POPIA.",
    points: [
      "Applications begin only after you have viewed the room and confirmed your interest.",
      "Interested applicants are asked to send a copy of their identity document directly to Mamarihle Holdings so that a written rental lease agreement can be drafted.",
      "The drafted lease agreement is sent to you to review, sign, and return before any payment is requested or tenancy begins.",
      "All prospective tenants are treated fairly and without unfair discrimination, subject to room suitability, occupancy limits, and completion of the written lease process.",
    ],
    reviewNote:
      "Draft wording — any additional screening checks, document requirements, or eligibility criteria must be confirmed by the business owner and verified for compliance with South African law.",
  },
  {
    id: "payments-deposit-policy",
    number: 5,
    title: "Rental Payments and Deposit Information",
    summary:
      "Clarifies how payments are handled after a lease agreement is signed. No online card payments are processed through this website.",
    legislationNote:
      "Prepared with reference to the Rental Housing Act (Act 50 of 1999).",
    points: [
      "Mamarihle Holdings does not take online card payments or upfront booking fees through this website.",
      "Official banking details are shared directly by Mamarihle Holdings only after your rental lease agreement has been signed and returned.",
      "Keys are handed over once payment is confirmed in accordance with your signed lease agreement.",
      "Any deposit requirements, interest handling, refund timelines, monthly rent due dates, and utility arrangements are governed strictly by the signed written lease agreement and applicable provisions of the Rental Housing Act.",
    ],
    reviewNote:
      "Draft wording — exact deposit terms, monthly payment dates, utility billing, and refund procedures are intentionally omitted here and must be confirmed by the business owner in the written lease agreement.",
  },
  {
    id: "maintenance-repairs-policy",
    number: 6,
    title: "Maintenance and Repairs Policy",
    summary:
      "Sets out general expectations for reporting and addressing residential maintenance issues.",
    legislationNote:
      "Prepared with reference to the Rental Housing Act (Act 50 of 1999).",
    points: [
      "Tenants should report maintenance faults, leaks, electrical issues, or safety concerns promptly to Mamarihle Holdings using the official contact channels.",
      "Landlord and tenant maintenance responsibilities, inspection procedures (including incoming and outgoing inspections), and access for repairs are detailed in the signed written lease agreement.",
      "Tenants are expected to keep their rooms clean and avoid unauthorised structural alterations or damage to fixtures and fittings.",
    ],
    reviewNote:
      "Draft wording — response timeframes, emergency contact procedures, and repair cost allocation require business-owner confirmation and alignment with the signed lease agreement.",
  },
  {
    id: "house-rules",
    number: 7,
    title: "House Rules",
    summary:
      "General residential conduct principles designed to keep all properties safe, clean, and respectful for every resident.",
    points: [
      "Respect neighbouring tenants by keeping noise at reasonable levels and maintaining shared spaces neatly where applicable.",
      "Respect the occupancy agreed for your room (single individual or couple) as recorded in your lease agreement.",
      "Cooperate with property security measures, including locking gates and keeping shared access areas clear.",
      "Specific property-level house rules (such as visitor rules, parking, laundry, waste disposal, or pet policies) are confirmed at viewing and included with your written lease agreement.",
    ],
    reviewNote:
      "Draft wording — property-specific house rules for White City, Vusimuzi, and Mhluzi should be finalised by the business owner and attached to each lease agreement.",
  },
  {
    id: "complaints-disputes",
    number: 8,
    title: "Complaints and Dispute Resolution",
    summary:
      "Explains how enquiries, complaints, or tenancy disagreements should be raised and resolved lawfully.",
    legislationNote:
      "Prepared with reference to the Rental Housing Act (Act 50 of 1999) and the Prevention of Illegal Eviction from and Unlawful Occupation of Land Act (PIE Act, Act 19 of 1998).",
    points: [
      "Tenants and prospective tenants are encouraged to raise any concern or complaint directly with Mamarihle Holdings by phone, WhatsApp, or email so it can be addressed promptly and constructively.",
      "Where a residential landlord-tenant dispute cannot be resolved directly, either party may seek guidance or lodge a complaint with the relevant provincial Rental Housing Tribunal in terms of the Rental Housing Act.",
      "Any termination of tenancy or eviction process in South Africa must follow lawful procedures, including the provisions of the signed lease agreement, the Rental Housing Act, and the PIE Act where applicable.",
    ],
    reviewNote:
      "Draft wording — formal notice periods, written escalation steps, and legal remedies should be confirmed by the business owner and reviewed by a South African legal practitioner.",
  },
];