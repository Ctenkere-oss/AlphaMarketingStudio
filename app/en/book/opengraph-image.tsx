import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { bookingEn } from "@/content/en";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Free consultation — Alpha Marketing Studio";

export default function Image() {
  return ogImage({ kicker: "Free consultation", title: bookingEn.h1, langue: "en" });
}
