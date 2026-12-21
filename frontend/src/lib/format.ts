/** "+994505115141" → "+994 50 511 51 41" (Azerbaijani numbers); anything else unchanged. */
export function formatPhone(raw: string): string {
  const d = raw.replace(/[^\d+]/g, '');
  const m = d.match(/^\+?994(\d{2})(\d{3})(\d{2})(\d{2})$/);
  return m ? `+994 ${m[1]} ${m[2]} ${m[3]} ${m[4]}` : raw;
}

export function telHref(raw: string): string {
  return `tel:${raw.replace(/[^\d+]/g, '')}`;
}

export function mapLinks(lat: string, lng: string, query: string) {
  const hasCoords = lat.trim() !== '' && lng.trim() !== '';
  const q = encodeURIComponent(hasCoords ? `${lat},${lng}` : query);
  return {
    embed: `https://maps.google.com/maps?q=${q}&z=15&output=embed`,
    open: `https://www.google.com/maps/search/?api=1&query=${q}`,
  };
}

export const SOCIALS = [
  ['social_instagram', 'instagram', 'Instagram'],
  ['social_facebook', 'facebook', 'Facebook'],
  ['social_tiktok', 'tiktok', 'TikTok'],
  ['social_linkedin', 'linkedin', 'LinkedIn'],
  ['social_youtube', 'youtube', 'YouTube'],
  ['social_whatsapp', 'whatsapp', 'WhatsApp'],
] as const;
