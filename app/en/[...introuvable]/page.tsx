import { notFound } from "next/navigation";

/** Toute adresse inconnue sous /en affiche la page 404 anglaise (app/en/not-found.tsx), avec l’en-tête anglais. */
export default function PageIntrouvable() {
  notFound();
}
