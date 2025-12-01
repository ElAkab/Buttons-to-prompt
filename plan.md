# Plan de Développement - Projet Prompts

Bon repos ! Voici un plan détaillé pour que vous puissiez reprendre le projet avec des idées claires.

---

### ✅ Bilan et Progrès Actuels

Vous avez déjà mis en place une base très solide et moderne. C'est un excellent point de départ.

- **Fondation Vue.js robuste** : Utilisation de la Composition API (`<script setup>`), architecture de composants claire (`PromptsView`, `PromptButton`), et communication inter-composants idiomatique (props/emits).
- **Réactivité maîtrisée** : Bonne utilisation de `ref` et `computed` pour un état réactif et efficace.
- **Connexion Frontend/Backend** : Le principe de la communication entre votre application Vue (Vite) et votre API Nuxt a été établi. La solution du **proxy Vite** est prête à être implémentée pour résoudre les problèmes de CORS en développement.
- **Fonctionnalité de base** : L'affichage des boutons et la logique de création d'un nouveau bouton sont en place.

---

### 🚀 Plan d'Attaque : Prochaines Étapes

Voici une proposition d'étapes structurées. Je les ai organisées dans un ordre qui me semble logique pour une montée en compétence progressive.

#### Étape 1 : Consolider la fonctionnalité de création de prompts

**Objectif** : Améliorer l'expérience utilisateur et la robustesse lors de la création de nouveaux boutons.

1.  **Couleur dynamique pour les nouveaux boutons** :
    *   **Pourquoi ?** Actuellement, tout nouveau bouton a la même couleur (`bg-accent`). C'est peu esthétique.
    *   **Comment ?**
        *   Créez un tableau de classes de couleurs (ex: `['btn-secondary', 'btn-accent', 'btn-info', 'btn-neutral']`).
        *   Dans votre fonction `addPrompt`, au lieu de `color: "bg-accent"`, choisissez une couleur de ce tableau. Pour faire simple, vous pouvez utiliser un index qui s'incrémente à chaque ajout et qui boucle sur le tableau (`nouvelIndex % couleurs.length`).

2.  **Gestion des doublons** :
    *   **Pourquoi ?** Pour éviter que l'utilisateur ne crée deux boutons avec le même nom, ce qui créerait des clés (`key`) dupliquées et des incohérences.
    *   **Comment ?** Dans `addPrompt`, avant de faire le `prompts.value.push(...)`, vérifiez si un prompt avec le même `label` existe déjà dans le tableau. Si oui, vous pouvez ignorer l'ajout ou afficher une petite alerte.

#### Étape 2 : Centraliser l'état avec Pinia

**Objectif** : Apprendre à utiliser un gestionnaire d'état, une compétence clé dans l'écosystème Vue.

*   **Pourquoi ?** Même si le projet est petit, intégrer Pinia maintenant est un excellent exercice. Cela vous apprend à séparer la logique de l'état (les données) de vos composants (la vue), ce qui rend le code beaucoup plus propre, maintenable et facile à tester.
*   **Plan d'action** :
    1.  **Installer Pinia** : `pnpm add pinia`
    2.  **Initialiser Pinia** : Dans `src/main.js`, importez `createPinia` et enregistrez-le dans votre application Vue : `app.use(createPinia())`.
    3.  **Créer un "Store"** :
        *   Créez un dossier `src/stores` et dedans un fichier `prompts.js`.
        *   Utilisez `defineStore` pour créer votre store.
        *   **`state`** : Déplacez-y le tableau `prompts` qui est actuellement dans `PromptsView.vue`.
        *   **`actions`** : Déplacez-y la logique de la fonction `addPrompt`.
        *   **`getters`** : Déplacez-y la logique de votre `computed` `normalPrompts`.
    4.  **Utiliser le Store** : Dans `PromptsView.vue`, importez et appelez votre store (`usePromptsStore`). Vous pourrez alors accéder à `prompts`, `normalPrompts` et `addPrompt` directement depuis le store, ce qui allègera énormément votre composant.

#### Étape 3 : Architecturer la logique des prompts

**Objectif** : Rendre la logique de `handlePromptClick` plus intelligente et évolutive.

*   **Pourquoi ?** À terme, chaque bouton aura une instruction (un "prompt") différente à envoyer à l'IA. Un simple `POST` avec le `label` du bouton ne suffira plus.
*   **Plan d'action** :
    1.  **Créer un "Composable" pour l'API** :
        *   Créez un dossier `src/composables` avec un fichier `useApi.js`.
        *   Ce fichier exportera une fonction (`export function useApi() { ... }`) qui gèrera l'état de l'appel API (`isLoading`, `data`, `error`) et la fonction `fetch` elle-même. Cela permet de réutiliser la logique d'appel partout sans la réécrire.
    2.  **Mettre en place une stratégie de prompts** :
        *   Dans votre store Pinia (ou ailleurs), créez un objet ou une `Map` qui associe l'`id` d'un prompt à une instruction spécifique.
        *   _Exemple :_
            ```javascript
            const promptTemplates = {
              'resume': 'Synthétise le texte suivant en 3 points clés : ',
              'code-explain': 'Explique ce bloc de code comme si j\'étais débutant : ',
              'improve-text': 'Corrige les fautes d\'orthographe et de grammaire et améliore la fluidité de ce texte : '
            };
            ```
        *   Votre fonction `handlePromptClick(id)` ira chercher le template correspondant à l'ID et l'utilisera pour construire la requête à envoyer à l'API.

#### Étape 4 : Écrire vos premiers tests avec Vitest

**Objectif** : Découvrir les tests automatisés pour assurer la qualité et la stabilité de votre code.

*   **Pourquoi est-ce pertinent ?** Savoir tester est une compétence non-négociable dans le monde professionnel. Vitest est intégré à Vite, ce qui le rend extrêmement rapide et simple à mettre en place. C'est le moment idéal pour commencer.
*   **Plan d'action** :
    1.  **Installer Vitest** : `pnpm add -D vitest @vue/test-utils jsdom`.
    2.  **Configurer** : Ajoutez la configuration de test dans `vite.config.js` et un script `"test": "vitest"` dans `package.json`.
    3.  **Tester une logique pure (le Store Pinia)** :
        *   Créez `src/stores/prompts.test.js`.
        *   Écrivez un test pour votre action `addPrompt`. Le test doit : 1. Créer une instance du store. 2. Appeler l'action `addPrompt`. 3. Vérifier que le tableau `prompts` dans l'état du store contient bien le nouvel élément.
    4.  **Tester un composant (`PromptButton.vue`)** :
        *   Créez `src/components/PromptButton.test.js`.
        *   Avec `@vue/test-utils`, "montez" le composant en lui passant des props.
        *   Vérifiez que le texte du bouton (`label`) est correctement affiché.
        *   Simulez un clic et vérifiez que l'événement `@click` a bien été émis avec l'`id` attendu.

---

Ce plan est dense, mais chaque étape vous fera découvrir un aspect fondamental du développement d'applications modernes avec Vue et Nuxt. Prenez-les dans l'ordre, à votre rythme.

Bon courage et amusez-vous bien !
