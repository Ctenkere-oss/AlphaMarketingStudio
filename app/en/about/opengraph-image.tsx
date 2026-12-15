import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { aboutEn } from "@/content/en";
import { site } from "@/content/site";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `${site.founder.name} — Alpha Marketing Studio`;

export default function Image() {
  return ogImage({ kicker: site.founder.name, title: aboutEn.h1, langue: "en" });
}
