export const WHATSAPP_NUMBER = "919447012345";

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
export function buildWhatsAppEnquiryUrl(payload: WhatsAppEnquiryPayload): string {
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

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
