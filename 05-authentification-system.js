// 1. Crée un tableau nommé `baseDeDonnees` qui contiendra des objets représentant des utilisateurs.
//    Chaque utilisateur doit avoir les propriétés suivantes :
//    - id: number (identifiant unique)
//    - nom: string
//    - email: string
//    - password: string
//    - estConnecte: boolean (indique si l'utilisateur est connecté)
//    - estBloque: boolean (indique si l'utilisateur est bloqué)

// 2. Écris une fonction `signUp(nom, email, password, confirmPassword)` qui :
//    - Vérifie si l'email existe déjà dans `baseDeDonnees`. Si oui, retourne un message d'erreur.
//    - Vérifie si `password` et `confirmPassword` sont identiques. Si non, retourne un message d'erreur.
//    - Sinon, ajoute le nouvel utilisateur à `baseDeDonnees` (avec un id unique, estConnecte à false, estBloque à false) et retourne l'objet utilisateur créé.

// 3. Écris une fonction `login(email, password)` qui :
//    - Recherche l'utilisateur correspondant à l'email dans `baseDeDonnees`.
//    - Si l'utilisateur n'existe pas ou si le mot de passe est incorrect, retourne un message d'erreur.
//    - Si l'utilisateur est bloqué (`estBloque` à true), retourne un message d'erreur spécifique.
//    - Sinon, met à jour `estConnecte` à true pour cet utilisateur et retourne l'objet utilisateur connecté.

/**
 * Tableau simulant une base de données d'utilisateurs.
 * Chaque objet doit avoir : id, nom, email, password, estConnecte, estBloque.
 */
let baseDeDonnees = [
  { id: 1, nom: "Alice Dupont", email: "alice@microdev.com", password: "mdpSecret123", estConnecte: false, estBloque: false },
  { id: 2, nom: "Bob Martin", email: "bob@microdev.com", password: "bobMdp456", estConnecte: true, estBloque: false },
  { id: 3, nom: "Charlie Bloque", email: "charlie@microdev.com", password: "mdpCharlie", estConnecte: false, estBloque: true } // Utilisateur bloqué pour test
];


function signUp(nom, email, password, confirmPassword) {

  const emailExistant = baseDeDonnees.find(user => user.email === email);
  if (emailExistant) {
    return "Erreur : Cet email est déjà utilisé. Veuillez vous connecter ou utiliser un autre email.";
  }


  if (password !== confirmPassword) {
    return "Erreur : Le mot de passe et sa confirmation ne correspondent pas.";
  }
  
 

 
  const lastId = baseDeDonnees.length > 0 ? baseDeDonnees[baseDeDonnees.length - 1].id : 0;
  const newId = lastId + 1;

  const newUser = {
    id: newId,
    nom: nom,
    email: email,
    password: password, 
    estConnecte: false, 
    estBloque: false
  };

  
  baseDeDonnees.push(newUser);

  console.log(`Utilisateur créé avec succès : ${newUser.email}`);
  return newUser;
}



function login(email, password) {
 
  const user = baseDeDonnees.find(u => u.email === email);

  
  if (!user || user.password !== password) {
    return "Erreur : Email ou mot de passe incorrect.";
  }

  if (user.estBloque) {
    return `Erreur : Le compte utilisateur pour ${user.email} est bloqué. Veuillez contacter l'administrateur.`;
  }


  user.estConnecte = true;

  console.log(`Connexion réussie pour : ${user.email}`);
  return user;
}


const userConnecte = login("alice@microdev.com", "mdpSecret123");
console.log(userConnecte);


module.exports = { baseDeDonnees, signUp, login };
