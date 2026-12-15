import { LangueDocument } from "@/components/layout/LangueDocument";

/** Version anglaise : tout le contenu de /en est balisé en anglais canadien. */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en-CA">
      <LangueDocument langue="en-CA" />
      {children}
    </div>
  );
}
