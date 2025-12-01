// /src/composables/randomColor.js

export function newColor(existingButtons = []) {
	// Définir les couleurs et styles dispo
	const colors = [
		"btn-neutral",
		"btn-primary",
		"btn-secondary",
		"btn-accent",
		"btn-info",
		"btn-success",
		"btn-warning",
		"btn-error",
	];

	const styles = [
		"btn-outline",
		"btn-dash",
		"btn-soft",
		"btn-ghost",
		"btn-link",
	];

	// --- Fonction utilitaire pour prendre un élément au hasard dans un tableau
	const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

	// --- Récupérer les classes déjà utilisées
	const usedColors = existingButtons.map((b) => b.color?.split(" ")[0]); // exemple : "btn-primary ..."
	const usedStyles = existingButtons.map((b) => b.color?.split(" ")[1]); // exemple : "btn-soft"

	// --- Filtrer les couleurs et styles dispo pour éviter doublons
	const availableColors = colors.filter((c) => !usedColors.includes(c));
	const availableStyles = styles.filter((s) => !usedStyles.includes(s));

	// --- Choisir aléatoirement, revenir aux options complètes si tout est utilisé
	const chosenColor = availableColors.length
		? pickRandom(availableColors)
		: pickRandom(colors);
	const chosenStyle = availableStyles.length
		? pickRandom(availableStyles)
		: pickRandom(styles);

	// --- Retourner la classe complète
	const lastColors = [chosenColor, chosenStyle];
	existingButtons.push(lastColors);
	return `${chosenColor} ${chosenStyle}`;
}
