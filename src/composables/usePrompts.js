// src/composables/usePrompts.js
import { ref } from "vue";
import { newColor } from "./randomColor";

// La seule chose que ce fichier exporte, c'est cette fonction.
export function usePrompts() {
	// --- TÉTATS ---
	const prompts = ref([
		{
			id: "resume",
			label: "Résume",
			color: "btn-primary",
			description:
				"Fais-moi un bref résumé de cette article tout en restant claire et détaillé.",
		},
		{
			id: "code-explain",
			label: "Code explication",
			color: "btn-warning",
			description:
				"Comment fonctionne ce code ? (Sois clair s'il te plait. N'hésite pas à faire des variantes pour des exemples)",
		},
		{
			id: "explain",
			label: "C'est quoi",
			color: "btn-success",
			description: "Explique moi",
		},
		{
			id: "correct",
			label: "Corrige",
			color: "btn-error",
			description: "Aide moi à corriger",
		},
		{
			id: "traduct",
			label: "Traduit",
			color: "btn-info",
			description: "Traduit moi ça s'il te plait",
		},
	]);

	const modalRef = ref(null); // `null` est mieux pour une ref de template
	const newPromptName = ref("");
	const newPromptText = ref("");

	const isEdit = ref(false);
	const isDelete = ref(false);

	// Savoir si on modifie un prompt
	const editigPromptId = ref(null);

	// Ouvre la modale DaisyUI
	function openCreateModal() {
		modalRef.value?.showModal();
	}

	function resetForm() {
		newPromptName.value = "";
		newPromptText.value = "";
		editigPromptId.value = null;
	}

	// Ferme la modale
	function closeModal() {
		modalRef.value?.close();
	}

	// Fonction : Créer ou éditer
	function addOrUpdatePrompt() {
		if (!newPromptName.value.trim() || !newPromptText.value.trim()) return;

		if (editigPromptId.value) {
			const index = prompts.value.findIndex(
				(p) => p.id === editigPromptId.value
			);

			if (index !== -1) {
				prompts.value[index].label = newPromptName.value;
				prompts.value[index].description = newPromptText.value;
			}

			closeModal();
			resetForm();
			return;
		}

		// 🔥 MODE CRÉATION
		prompts.value.push({
			id: newPromptName.value.toLowerCase().replace(/\s+/g, "-"),
			label: newPromptName.value,
			color: newColor([
				"btn-primary",
				"btn-warning",
				"btn-success",
				"btn-error",
				"btn-info",
			]),
			description: newPromptText.value,
		});

		closeModal();
		resetForm();
	}

	function toggleEdit() {
		// CORRECTION CLÉ : Il faut modifier la .value d'une ref !
		if (isEdit.value) isDelete.value = false;
	}

	function toggleDelete() {
		// CORRECTION CLÉ : Pareil ici
		if (isDelete.value) isEdit.value = false;
	}

	function letsDelete(id) {
		const index = prompts.value.findIndex((b) => b.id === id);
		if (index !== -1) prompts.value.splice(index, 1);
	}

	function letsEdit(id) {
		const prompt = prompts.value.find((p) => p.id === id);
		if (!prompt) return;

		editigPromptId.value = id;
		newPromptName.value = prompt.label;
		newPromptText.value = prompt.description;
		openCreateModal();
	}

	async function handlePromptClick(id) {
		if (isDelete.value) return letsDelete(id);
		if (isEdit.value) return letsEdit(id);

		const prompt = prompts.value.find((p) => p.id === id);
		console.log(
			`Label : ${prompt.label} | Description : ${prompt.description}`
		);

		const req = await fetch("/api/ask", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ prompt }),
		});
		const data = await req.json();
		console.log(data);
	}

	// --- ON RETOURNE TOUT À LA FIN ---
	return {
		// États
		prompts,
		modalRef,
		newPromptName,
		newPromptText,
		isEdit,
		isDelete,
		// Fonctions
		openCreateModal,
		closeModal,
		addOrUpdatePrompt,
		toggleEdit,
		toggleDelete,
		handlePromptClick,
		letsDelete,
		letsEdit,
	};
}
