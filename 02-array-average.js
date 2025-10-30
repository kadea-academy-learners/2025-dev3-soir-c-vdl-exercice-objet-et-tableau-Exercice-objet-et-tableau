// Crée un tableau `notes` contenant 5 nombres
// Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
// - Calcule la moyenne des notes
// - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"

// 1. Création du tableau de notes
const notes = [12, 8, 15, 10, 14];


function averageNote(notes) {
  
  const somme = notes.reduce((accumulateur, noteCourante) => accumulateur + noteCourante, 0);


  const moyenne = somme / notes.length;

  console.log(`La moyenne des notes est : ${moyenne.toFixed(2)}`); 


  if (moyenne >= 10) {
    return "Réussi";
  } else {
    return "Échoué";
  }
}
const resultat = averageNote(notes);
console.log(`Résultat de l'évaluation : ${resultat}`);

module.exports = {
	averageNote,
};



