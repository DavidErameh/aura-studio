export const SELLER_WHATSAPP_NUMBER = "234XXXXXXXXXX";
export const DESIGNER_WHATSAPP_NUMBER = "234XXXXXXXXXX";
export const DESIGNER_PHONE = "+234 XXX XXX XXXX";
export const DESIGNER_PHONE_HREF = "tel:+234XXXXXXXXXX";

export const SITE_URL = "https://your-domain.com";

export const CITY_PLACEHOLDER = "[Your City]";
export const AREA_PLACEHOLDER = "[Your Area / City, e.g. Bodija, Ibadan]";
export const WORKING_HOURS_PLACEHOLDER = "[Mon - Sat, 9:00 AM - 6:00 PM]";
export const STARTING_PRICE_PLACEHOLDER = "₦___";

/**
 * Add real profile URLs here when ready.
 * Empty strings keep social icons hidden so there are no dead links.
 */
export const SOCIAL_LINKS = {
  instagram: "",
  facebook: "",
  tiktok: "",
  pinterest: "",
} as const;

export function getSellerWhatsAppUrl(businessName: string): string {
  const text = `Hello, I saw the sample website for ${businessName} and I'd like to get it.`;
  return `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function getDesignerWhatsAppUrl(message?: string): string {
  if (!message) {
    return `https://wa.me/${DESIGNER_WHATSAPP_NUMBER}`;
  }
  return `https://wa.me/${DESIGNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
