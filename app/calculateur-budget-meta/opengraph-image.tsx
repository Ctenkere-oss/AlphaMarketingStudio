import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Calculateur de budget Meta — Alpha Marketing Studio";

export default function Image() {
  return ogImage({ kicker: "Outil gratuit", title: "Calculateur de budget publicitaire Facebook et Instagram" });
}
