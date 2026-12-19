import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Portfolio — Alpha Marketing Studio";

export default function Image() {
  return ogImage({ kicker: "Portfolio", title: "Video ads and social media content", langue: "en" });
}
