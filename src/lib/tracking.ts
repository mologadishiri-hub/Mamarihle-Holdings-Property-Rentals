export const TRACKING_URL = "https://script.google.com/macros/s/AKfycbwGJ8xWnzY6WV8qTdS7toibNvFuTENkhUo610bMCMUrTCrIWBN7phD_Yl3_IZILdggvGA/exec";

export interface EnquiryDetails {
  name: string;
  phone: string;
  area: string;
  room: string;
  message: string;
}

function postTracking(fields: Record<string, string>): void {
  if (typeof window === "undefined") return;

  try {
    void fetch(TRACKING_URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(fields),
    }).catch(() => undefined);
  } catch {
    // Tracking is best-effort and must never interfere with the visitor's action.
  }
}

export function trackClick(button: string): void {
  if (typeof window === "undefined") return;

  postTracking({
    type: "click",
    page: window.location.pathname,
    button,
    device: window.innerWidth < 768 ? "Mobile" : "Desktop",
  });
}

export function trackEnquiry(details: EnquiryDetails): void {
  postTracking({
    type: "enquiry",
    name: details.name,
    phone: details.phone,
    area: details.area,
    room: details.room,
    message: details.message,
  });
}

// Enquiries await the transport only: a no-cors response is opaque, not readable.
// Unlike click tracking, a rejected fetch must reach the form's error handler.
export async function sendEnquiry(details: EnquiryDetails): Promise<void> {
  await fetch(TRACKING_URL, {
    method: "POST",
    mode: "no-cors",
    body: new URLSearchParams({
      type: "enquiry",
      name: details.name,
      phone: details.phone,
      area: details.area,
      room: details.room,
      message: details.message,
    }),
  });
}
