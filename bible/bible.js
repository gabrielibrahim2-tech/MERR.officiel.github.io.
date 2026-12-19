let bible = [];
let livreActuel = null;
let chapitreActuel = 0;

const selectLivre = document.getElementById("livre");
const selectChapitre = document.getElementById("chapitre");
const zoneVersets = document.getElementById("versets");
const titre = document.getElementById("titreChapitre");
const recherche = document.getElementById("recherche");

async function chargerBible() {
try {
const reponse = await fetch("bible-lsg1910.json");

if (!reponse.ok) {
throw new Error("Fichier Bible introuvable.");
}

const donnees = await reponse.json();

bible = donnees.books;

if (!Array.isArray(bible) || bible.length === 0) {
throw new Error("Aucun livre trouvé dans le fichier Bible.");
}

selectLivre.innerHTML = '<option value="">Choisir un livre</option>';

bible.forEach((livre, index) => {
const option = document.createElement("option");
option.value = index;
option.textContent = livre.name;
selectLivre.appendChild(option);
});

// Sélectionner automatiquement le premier livre
selectLivre.value = "0";
chargerChapitres(0);

} catch (erreur) {
zoneVersets.textContent =
"Erreur de chargement : " + erreur.message;
console.error(erreur);
}
}

function chargerChapitres(index) {
livreActuel = bible[index];

if (!livreActuel || !Array.isArray(livreActuel.chapters)) {
zoneVersets.textContent = "Impossible de charger les chapitres.";
return;
}

selectChapitre.innerHTML = "";

livreActuel.chapters.forEach((chapitre, index) => {
const option = document.createElement("option");

option.value = index;
option.textContent = "Chapitre " + chapitre.number;

selectChapitre.appendChild(option);
});

chapitreActuel = 0;
selectChapitre.value = "0";

afficherChapitre();
}

function afficherChapitre() {
if (!livreActuel) return;

const chapitre = livreActuel.chapters[chapitreActuel];

if (!chapitre || !Array.isArray(chapitre.verses)) {
zoneVersets.textContent = "Chapitre introuvable.";
return;
}

titre.textContent =
livreActuel.name + " - Chapitre " + chapitre.number;

zoneVersets.innerHTML = "";

chapitre.verses.forEach(verset => {
const paragraphe = document.createElement("p");
paragraphe.className = "verset";

const numero = document.createElement("span");
numero.className = "numero";
numero.textContent = verset.verse + ".";

paragraphe.appendChild(numero);

paragraphe.appendChild(
document.createTextNode(" " + verset.text)
);

zoneVersets.appendChild(paragraphe);
});

// Réinitialiser la recherche
recherche.value = "";
}

// Choisir un livre
selectLivre.addEventListener("change", () => {
if (selectLivre.value === "") return;

chargerChapitres(Number(selectLivre.value));
});

// Choisir un chapitre
selectChapitre.addEventListener("change", () => {
if (selectChapitre.value === "") return;

chapitreActuel = Number(selectChapitre.value);
afficherChapitre();
});

// Chapitre précédent
document.getElementById("precedent").addEventListener("click", () => {
if (!livreActuel || chapitreActuel <= 0) return;

chapitreActuel--;

selectChapitre.value = chapitreActuel;
afficherChapitre();
});

// Chapitre suivant
document.getElementById("suivant").addEventListener("click", () => {
if (!livreActuel ||
chapitreActuel >= livreActuel.chapters.length - 1) return;

chapitreActuel++;

selectChapitre.value = chapitreActuel;
afficherChapitre();
});

// Recherche dans le chapitre affiché
recherche.addEventListener("input", () => {
const terme = recherche.value.toLowerCase().trim();

document.querySelectorAll(".verset").forEach(verset => {
verset.style.display =
verset.textContent.toLowerCase().includes(terme)
? ""
: "none";
});
});

// Lancer la Bible
chargerBible();