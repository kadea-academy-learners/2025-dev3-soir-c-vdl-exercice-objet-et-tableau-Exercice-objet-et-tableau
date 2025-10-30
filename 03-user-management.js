// Crée une fonction whoIsAdmin qui affiche les noms des utilisateurs qui sont admin qui prends en paramètre un tableau d'objet d'utilisateurs .
// Chaque objet utilisateur a les propriétés suivantes :
// - nom (string)
// - age (number)
// - estAdmin (boolean)
// La fonction doit retourner un tableau contenant les noms des utilisateurs qui sont admin.

function whoIsAdmin() {
	const admins = users.filter(user => user.estAdmin === true);

	const adminNames = admins.map(admin => admin.nom);

	return adminNames;
}
const users =[
	{nom:"Bimpula", age: 22, estadmin: true},
	{nom:"Kigoyila", age: 25, estadmin: false},
]
const administrateurs = whoIsAdmin(users);

console.log("Les administrateurs sont :");
console.log(users);

module.exports = {
	whoIsAdmin,
};


