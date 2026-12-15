import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { servicesPageEn } from "@/content/en";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Services — Alpha Marketing Studio";

export default function Image() {
  return ogImage({ kicker: "Services", title: servicesPageEn.h1, langue: "en" });
}
