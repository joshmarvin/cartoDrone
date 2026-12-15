// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

/* ===== MENU ===== */

// On récupère le bouton et le menu dans le HTML.
const boutonMenu = document.querySelector(".menu-burger");
const menuPrincipal = document.querySelector("#menu-principal");

// On vérifie que ces éléments existent sur la page.
if (boutonMenu && menuPrincipal) {

  // Au clic, on ouvre ou ferme le menu.
  boutonMenu.addEventListener("click", function () {

    const menuOuvert = menuPrincipal.classList.toggle("ouvert");

    // On actualise l'état du bouton pour l'accessibilité.
    boutonMenu.setAttribute("aria-expanded", menuOuvert);

    // On adapte le texte accessible du bouton.
    boutonMenu.setAttribute(
      "aria-label",
      menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
    );

  });

}



// ==========================================
// PAGE ANALYSES DU SOL
// ==========================================


// On vérifie que les données du sol sont disponibles.
if (typeof analyseSol !== "undefined") {

  // Cette fonction affiche une valeur ou un message d'attente.
  function afficherAnalyse(id, valeur, unite = "") {

    const element = document.getElementById(id);

    // On vérifie que l'élément existe sur la page.
    if (!element) {
      return;
    }

    // On affiche un message si le résultat n'est pas disponible.
    if (valeur === null || valeur === undefined || valeur === "") {
      element.textContent = "En attente des résultats";
    } else {
      element.textContent = valeur + unite;
    }
  }

  // Affichage des résultats du sol.
  afficherAnalyse("valeur-ph", analyseSol.ph);
  afficherAnalyse("valeur-azote", analyseSol.azote, " kg N/ha");
  afficherAnalyse("valeur-phosphore", analyseSol.phosphore, " kg P₂O₅/ha");
  afficherAnalyse("valeur-potassium", analyseSol.potassium, " kg K₂O/ha");
  afficherAnalyse("valeur-matiere-organique", analyseSol.matiereOrganique, " %");
  afficherAnalyse("valeur-texture", analyseSol.texture);

}




// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
