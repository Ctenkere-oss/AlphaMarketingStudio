/**
 * Ordre des vidéos du portfolio et du téléphone de l'accueil.
 * Les cinq premières sont fixes (Adrian, Rama, Adrian, Rama, Me Barry) ;
 * le reste est mélangé à chaque visite, en évitant autant que possible
 * deux vidéos de la même personne à la suite.
 *
 * Les cinq premières ne changent jamais : c'est la première qui est rendue
 * par le serveur, elle doit être identique des deux côtés.
 */

type Personne = "adrian" | "rama" | "barry" | "autre";

const personnes: Record<number, Personne> = {
  5: "adrian", 6: "adrian", 7: "adrian", 11: "adrian", 12: "adrian", 13: "adrian",
  0: "rama", 2: "rama", 8: "rama", 10: "rama",
  3: "barry", 4: "barry", 9: "barry", 14: "barry", 15: "barry", 16: "barry",
  1: "autre",
};

/** Adrian (construction), Rama (3 mythes), Adrian (concessionnaire), Rama (Entrée express), Me Barry (Day in the Life). */
export const debut = [11, 8, 13, 10, 16];

function voisinsIdentiques(ordre: number[]) {
  let n = 0;
  for (let i = 0; i < ordre.length - 1; i++) if (personnes[ordre[i]] === personnes[ordre[i + 1]]) n++;
  return n;
}

function melanger<T>(liste: T[]): T[] {
  const copie = [...liste];
  for (let k = copie.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [copie[k], copie[j]] = [copie[j], copie[k]];
  }
  return copie;
}

/** Les cinq vidéos de départ, puis `reste` mélangé (le meilleur de 300 tirages). */
export function ordreAvecDebut(reste: number[]): number[] {
  let meilleur = [...debut, ...reste];
  let score = voisinsIdentiques(meilleur);
  for (let essai = 0; essai < 300 && score > 0; essai++) {
    const ordre = [...debut, ...melanger(reste)];
    const s = voisinsIdentiques(ordre);
    if (s < score) {
      meilleur = ordre;
      score = s;
    }
  }
  return meilleur;
}
