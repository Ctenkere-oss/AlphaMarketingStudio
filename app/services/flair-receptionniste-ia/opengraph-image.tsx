import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { flair } from "@/content/agents";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `${flair.nom} — ${flair.acronyme}`;

export default function Image() {
  return ogImage({ kicker: `Agent IA — ${flair.nom}`, title: flair.h1 });
}
