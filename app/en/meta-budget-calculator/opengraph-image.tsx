import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Meta budget calculator — Alpha Marketing Studio";

export default function Image() {
  return ogImage({ kicker: "Free tool", title: "Facebook and Instagram ad budget calculator", langue: "en" });
}
