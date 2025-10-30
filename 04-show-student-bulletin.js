// Tu disposes d'un tableau nommé `eleves` dont chaque élément est un objet ayant la structure suivante :
// {
//   nom: string,      // Le nom de l'élève
//   notes: number[]   // Un tableau de notes (nombres) obtenues par l'élève
// }
//
// Écris une fonction `showStudentBulletin(eleves)` qui, pour chaque élève du tableau, retourne un bulletin scolaire contenant :
// - Son nom
// - Sa moyenne (calculée à partir de ses notes, arrondie à deux décimales)
// - Un commentaire basé sur la moyenne obtenue :
//     - Moyenne >= 16 : "Excellent"
//     - Moyenne >= 14 : "Très Bien"
//     - Moyenne >= 12 : "Bien"
//     - Moyenne >= 10 : "Passable"
//     - Moyenne < 10  : "À revoir"
// Dans le cas où l'élève n'a pas de notes, la moyenne doit être considérée comme 0 et le commentaire "À revoir".


function showStudentBulletin(eleves) {

  const getCommentaire = (moyenne) => {
    if (moyenne >= 16) {
      return "Excellent";
    } else if (moyenne >= 14) {
      return "Très Bien";
    } else if (moyenne >= 12) {
      return "Bien";
    } else if (moyenne >= 10) {
      return "Passable";
    } else {
      return "À revoir";
    }
  };

  const bulletins = eleves.map(eleve => {
    let moyenne = 0;
    const nbNotes = eleve.notes ? eleve.notes.length : 0;

    if (nbNotes > 0) {
    
      const somme = eleve.notes.reduce((acc, note) => acc + note, 0);

      moyenne = somme / nbNotes;
    } 


    const moyenneArrondie = parseFloat(moyenne.toFixed(2));

    const commentaire = getCommentaire(moyenneArrondie);

  
    return {
      nom: eleve.nom,
      moyenne: moyenneArrondie,
      commentaire: commentaire
    };
  });

  return bulletins;
}

const listeEleves = [
  { nom: "Alice", notes: [18, 17.5, 19] },
  { nom: "Bob", notes: [12, 11, 13.5, 10] },
  { nom: "Charlie", notes: [9, 8, 10.5] },
  { nom: "Diane", notes: [14.5, 15] },
  { nom: "Ethan", notes: [] } 
];

const resultatBulletins = showStudentBulletin(listeEleves);

console.log(resultatBulletins);

module.exports = {
	showStudentBulletin,
};