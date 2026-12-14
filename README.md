# AI Advisor Prep — Mauritanie

Préparation **indépendante et non officielle** au poste de conseiller.ère en innovation IA de la GIZ (DIGITAL-Y), basée sur les TDR et les sources publiques consultées le 14 décembre 2026. Le véritable sujet et format du test sont inconnus. Les barèmes, durées, cibles et budgets sont pédagogiques.

## Fonctionnalités

- 8 cours, deux exercices complémentaires en arabe, références documentaires.
- 3 tests blancs de 180 minutes (21 questions ouvertes, 100 points chacun), corrigés modèles et barèmes détaillés.
- Modes révision et examen : brouillon sauvegardé, délai absolu persistant, remise automatique à expiration, corrigés masqués pendant le test.
- Auto-évaluation manuelle, export de la copie en texte.
- 25 flashcards, 24 QCM expliqués, filtres par thème.
- Tableau de bord, export/import JSON, effacement des données.
- Interface responsive sans dépendance externe.

## Lancer localement

Aucune installation npm, aucun backend, aucune clé API. Ouvrir `index.html` ou utiliser un serveur statique (recommandé pour un stockage local stable) :

```bash
python3 -m http.server 8000
```

Ouvrir `http://localhost:8000/`. Le stockage local est lié à l'origine du site et au navigateur. En navigation privée ou sous `file://`, il peut être indisponible ; l'application le signale et fonctionne alors en mémoire de session. Exporter régulièrement sa progression.

## Publier sur GitHub Pages

1. Créer sur GitHub un dépôt vide nommé `ai-advisor-prep` (public pour GitHub Pages gratuit).
2. Dans le dossier extrait :

```bash
git init -b main
git add .
git commit -m "Initial release: AI Advisor Prep"
git remote add origin https://github.com/VOTRE_USERNAME/ai-advisor-prep.git
git push -u origin main
```

3. Sur GitHub, **Settings → Pages → Build and deployment → Source → GitHub Actions**. Le workflow fourni valide et publie le site. Si nécessaire, lancer manuellement Actions → Deploy GitHub Pages → Run workflow.
4. Adresse attendue : `https://VOTRE_USERNAME.github.io/ai-advisor-prep/`. L'adresse effective apparaît dans Settings → Pages. Le site n'a pas encore été publié.

Alternative : Settings → Pages → Deploy from a branch → `main` → `/ (root)` ; `.nojekyll` est inclus. Choisir un seul mécanisme de déploiement.

## Modifier le contenu

`assets/content.json` est le référentiel. Après modification, synchroniser le script embarqué (ce choix permet aussi un accès sans serveur) :

```bash
node --input-type=module -e "import fs from 'node:fs'; const c=JSON.parse(fs.readFileSync('assets/content.json','utf8')); fs.writeFileSync('assets/content.js','window.PREP_CONTENT = '+JSON.stringify(c)+';\n')"
node tests/validate-content.mjs
node --check assets/app.js
```

Les exercices contiennent un énoncé, une réponse modèle, des critères de notation pondérés et un temps conseillé. Le rendu prend en charge les paragraphes et tableaux Markdown simples, sans injection HTML. Les références apparaissent dans les cours et la bibliothèque.

## Structure

```text
index.html
assets/
  app.js         Navigation, sessions, suivi et interactions
  style.css      Interface responsive
  content.json   Référentiel pédagogique
  content.js     Référentiel embarqué généré depuis le JSON
  icon.svg       Identité visuelle indépendante
.github/workflows/deploy.yml
tests/validate-content.mjs
```

## Limites et confidentialité

- Pas de correction automatique IA : les exercices ouverts sont notés manuellement par l'utilisateur ; les QCM sont corrigés automatiquement.
- Mode examen pédagogique : les corrigés sont masqués dans l'interface, mais restent accessibles dans le code public. Il ne s'agit pas d'un environnement d'examen sécurisé.
- Pas de synchronisation automatique, ni de compte. Export/import manuel. Recommencer un test remplace la copie précédente ; exporter avant.
- Aucun sujet officiel n'a été identifié. Les scénarios et chiffres sont illustratifs. Le PDF de recrutement joint n'est pas redistribué ; un lien vers l'annonce publique est fourni.
- Les références externes nécessitent Internet ; le site ne dépend d'aucune bibliothèque distante et ne transmet pas les réponses à un serveur.
- La version statique HTML/CSS/JavaScript a été choisie pour garantir une exécution sans installation de dépendances ; le registre npm était inaccessible dans l'environnement de réalisation.
