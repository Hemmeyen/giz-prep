# Vérifications de livraison

- Validation Node du référentiel : réussie (nombre de questions, points, durée, barèmes, identifiants, références, correspondance JSON/JS).
- Vérification syntaxique de `assets/app.js` : réussie.
- Chromium headless, vue 1440 px et vue mobile 393 px : parcours cours, lancement de test, saisie et navigation, masquage des corrigés, remise, auto-évaluation, export de copie, flashcards, QCM, export/import, recherche, expiration simulée. Aucun message d'erreur JavaScript dans ce scénario. Pas de défilement horizontal sur les écrans mobiles vérifiés.
- Limite : les navigations directes localhost et file:// étaient bloquées par la politique du navigateur de test. Les tests fonctionnels ont été réalisés en injectant la page autonome en mémoire avec un substitut de l'API Storage. La persistance native après fermeture complète et le déploiement GitHub Pages réel restent à vérifier sur l'hébergement final.
