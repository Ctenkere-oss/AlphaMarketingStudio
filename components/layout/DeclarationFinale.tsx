"use client";

import { usePathname } from "next/navigation";

/**
 * Enveloppe de la déclaration finale du pied de page.
 *
 * Les pages qui ont déjà leur propre appel final (les pages des agents IA)
 * la masquent, pour ne pas enchaîner deux appels à l'action — dont un qui
 * parlerait d'audit à quelqu'un venu pour un agent. `usePathname` répond
 * aussi au rendu serveur : la section n'apparaît pas puis ne disparaît pas.
 *
 * La liste est passée par le pied de page (composant serveur) : le texte
 * des pages des agents n'entre pas dans le JavaScript du navigateur.
 */
export function DeclarationFinale({
  masquerSur,
  children,
}: {
  masquerSur: string[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return masquerSur.includes(pathname) ? null : <>{children}</>;
}
