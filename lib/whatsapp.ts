export const CONTACT_INFO = {
  primaryPhoneDisplay: "+91 97451 11149",
  primaryPhoneRaw: "919745111149",
  primaryPhoneTel: "+919745111149",
  secondaryPhoneDisplay: "+91 97459 11141",
  secondaryPhoneRaw: "919745911141",
  secondaryPhoneTel: "+919745911141",
  email: "kochuvilasolars@gmail.com",
  addressStreet: "Pangode, Thiruvananthapuram",
  addressStatePin: "Keralam – 695609",
  fullAddress: "Kochuvila Solars, Pangode, Thiruvananthapuram, Keralam 695609",
  mapsUrl: "https://maps.google.com/?q=Kochuvila+Solars,+Pangode,+Thiruvananthapuram,+Kerala+695609",
} as const;

export const WHATSAPP_NUMBER = CONTACT_INFO.primaryPhoneRaw;

export const DEFAULT_WHATSAPP_URL = `https://wa.me/${CONTACT_INFO.primaryPhoneRaw}?text=${encodeURIComponent(
  "Hello Kochuvila Solars! I would like to enquire about a solar installation."
)}`;

export interface WhatsAppEnquiryPayload {
  name: string;
  phone: string;
  location?: string;
  serviceType?: string;
  monthlyBill?: string;
  roofType?: string;
  message?: string;
}

/**
 * Formats user enquiry details into a clean WhatsApp pre-filled chat URL.
 */
export function buildWhatsAppEnquiryUrl(
  payload: WhatsAppEnquiryPayload,
  targetNumber: string = WHATSAPP_NUMBER
): string {
  const lines = [
    "Hello Kochuvila Solars! I would like to enquire about a solar installation:",
    "",
    `*Name:* ${payload.name.trim()}`,
    `*Phone / WhatsApp:* ${payload.phone.trim()}`,
  ];

  if (payload.location?.trim()) {
    lines.push(`*Location:* ${payload.location.trim()}`);
  }
  if (payload.serviceType?.trim()) {
    lines.push(`*System of Interest:* ${payload.serviceType.trim()}`);
  }
  if (payload.monthlyBill?.trim()) {
    lines.push(`*Average Monthly Bill:* ${payload.monthlyBill.trim()}`);
  }
  if (payload.roofType?.trim()) {
    lines.push(`*Roof Type:* ${payload.roofType.trim()}`);
  }
  if (payload.message?.trim()) {
    lines.push(`*Details:* ${payload.message.trim()}`);
  }

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
