import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { alfa } from "@/content/agents";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `${alfa.nom} — ${alfa.acronyme}`;

export default function Image() {
  return ogImage({ kicker: `Agent IA — ${alfa.nom}`, title: alfa.h1 });
}
