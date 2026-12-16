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

/* ===== OUTIL DE RECOMMANDATION ===== */

// Récupération des éléments du formulaire.
const formulaireRecommandation = document.querySelector(
  "#formulaire-recommandation"
);

const listeCultures = document.querySelector("#culture");
const champSuperficie = document.querySelector("#superficie");

// Vérification des éléments et des données.
if (
  formulaireRecommandation &&
  listeCultures &&
  champSuperficie &&
  typeof besoinsCultures !== "undefined"
) {

  // ===== AFFICHER LES CULTURES =====

  besoinsCultures.forEach(function (culture) {
    const option = document.createElement("option");

    option.value = culture.id;
    option.textContent = culture.nom;

    listeCultures.appendChild(option);
  });

  // ===== AFFICHER LA PHOTO =====

  const imageCulture = document.querySelector("#image-culture");

  listeCultures.addEventListener("change", function () {

    const cultureChoisie = besoinsCultures.find(function (culture) {
      return culture.id === listeCultures.value;
    });

    if (cultureChoisie && cultureChoisie.image && imageCulture) {
      imageCulture.src = cultureChoisie.image;
      imageCulture.alt = "Culture de " + cultureChoisie.nom;
    }
  });

  // ===== TRAITER LE FORMULAIRE =====

  formulaireRecommandation.addEventListener("submit", function (evenement) {

    // Empêcher le rechargement de la page.
    evenement.preventDefault();

    const identifiantCulture = listeCultures.value;
    const superficie = Number(champSuperficie.value);

    const cultureChoisie = besoinsCultures.find(function (culture) {
      return culture.id === identifiantCulture;
    });

    const resultatStatut = document.querySelector("#resultat-statut");
    const resultatMessage = document.querySelector("#resultat-message");

    // Vérifier les informations saisies.
    if (
      !cultureChoisie ||
      !Number.isFinite(superficie) ||
      superficie <= 0
    ) {
      resultatStatut.textContent = "Informations invalides";
      resultatMessage.textContent =
        "Choisissez une culture et indiquez une superficie valide.";
      return;
    }

    // Vérifier si les analyses du sol sont disponibles.
    if (
      typeof analyseSol === "undefined" ||
      analyseSol.ph === null ||
      analyseSol.azote === null ||
      analyseSol.phosphore === null ||
      analyseSol.potassium === null ||
      analyseSol.matiereOrganique === null ||
      analyseSol.texture === null
    ) {
      resultatStatut.textContent = "Analyse en attente";
      resultatMessage.textContent =
        "Les résultats du laboratoire sont nécessaires pour établir une recommandation fiable.";
      return;
    }

  });

}

// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====



/* ===== FORMULAIRE DE CONTACT ===== */

// Récupération du formulaire et des champs.
const formulaireContact = document.querySelector("#formulaire-contact");

const champNom = document.querySelector("#nom-contact");
const champEmail = document.querySelector("#email-contact");
const champSujet = document.querySelector("#sujet-contact");
const champMessage = document.querySelector("#message-contact");

const messageContactStatut = document.querySelector(
  "#message-contact-statut"
);

// Vérifier que les éléments existent sur la page Contact.
if (
  formulaireContact &&
  champNom &&
  champEmail &&
  champMessage &&
  messageContactStatut
) {

  formulaireContact.addEventListener("submit", function (evenement) {

    // Empêcher le rechargement de la page.
    evenement.preventDefault();

    // Récupérer les valeurs saisies.
    const nom = champNom.value.trim();
    const email = champEmail.value.trim();
    const sujet = champSujet.value.trim();
    const message = champMessage.value.trim();

    // Vérifier que les champs obligatoires sont remplis.
    if (nom === "" || email === "" || message === "") {
      messageContactStatut.textContent =
        "Veuillez remplir tous les champs obligatoires.";
      return;
    }

    // Vérifier le format de l'adresse e-mail.
    if (!champEmail.validity.valid) {
      messageContactStatut.textContent =
        "Veuillez saisir une adresse e-mail valide.";
      champEmail.focus();
      return;
    }

    // Vérifier la longueur du message.
    if (message.length < 10) {
      messageContactStatut.textContent =
        "Votre message doit contenir au moins 10 caractères.";
      champMessage.focus();
      return;
    }

    // Afficher une confirmation de validation.
    messageContactStatut.textContent =
      "Votre formulaire est correctement rempli. L'envoi du message sera disponible après configuration du service d'envoi.";

    // Réinitialiser le formulaire.
    formulaireContact.reset();

  });

}
