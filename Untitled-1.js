const produits = [
  { id: 1, nom: "Clavier", categorie: "Accessoires", prix: 120, stock: 5 },
  { id: 2, nom: "Souris", categorie: "Accessoires", prix: 80, stock: 8 },
  { id: 3, nom: "Écran", categorie: "Informatique", prix: 900, stock: 0 },
  { id: 4, nom: "Casque", categorie: "Accessoires", prix: 240, stock: 3 }
];

console.log("--- Catalogue ---");
produits.forEach((p) => {
  console.log(`- ${p.nom} : ${p.prix} MAD`);
});

console.log("\n--- Produits disponibles ---");
const disponibles = produits.filter((p) => p.stock > 0);
console.log("Nombre :", disponibles.length);
disponibles.forEach((p) => {
  console.log(`* ${p.nom} (stock: ${p.stock})`);
});

console.log("\n--- Valeur du stock ---");
const valeurStock = produits.reduce((acc, p) => acc + p.prix * p.stock, 0);
console.log("Total :", valeurStock, "MAD");

console.log("\n--- Moins cher disponible ---");
if (disponibles.length === 0) {
  console.log("Aucun produit disponible.");
} else {
  const moinsCher = disponibles.reduce((min, p) => (p.prix < min.prix ? p : min), disponibles[0]);
  const { nom, prix } = moinsCher;
  console.log(`Moins cher : ${nom} (${prix} MAD)`);
}

console.log("\n--- Résumé ---");
const resume = produits.map((p) => `${p.nom} : ${p.prix} MAD - ${p.stock} unités`);
resume.forEach((item) => console.log(item));

function estValide(produit) {
  return (
    typeof produit.prix === "number" &&
    Number.isFinite(produit.prix) &&
    produit.prix >= 0 &&
    typeof produit.stock === "number" &&
    Number.isFinite(produit.stock) &&
    produit.stock >= 0
  );
}

console.log("\n--- Validation ---");
produits.forEach((p) => {
  console.log(p.nom, "->", estValide(p));
});