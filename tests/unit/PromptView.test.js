// Import de la fonction `mount` de Vue Test Utils pour monter et tester un composant Vue
import { mount } from "@vue/test-utils";

// Import des fonctions Vue `ref` et `computed` pour gérer des reactive refs dans le mock
import { ref, computed } from "vue";

// Import des fonctions de test de Vitest :
// - describe : regroupe des tests
// - it : définit un test individuel
// - expect : assertions
// - vi : fonctions utilitaires (mocks, spies, timers…)
import { describe, it, expect, vi } from "vitest";

// Import du composant Vue à tester
import PromptsView from "../../src/components/PromptsView.vue";

// --- Spy global accessible ---
// Création d'un spy avec Vitest pour suivre les appels à handlePromptClick
const handlePromptClickSpy = vi.fn();

// --- Mock complet du composable ---
// On dit à Vitest : à chaque fois que le module "@/composables/usePrompts" est importé,
// utilisez ce mock à la place du vrai composable.
vi.mock("@/composables/usePrompts", () => ({
	usePrompts: () => ({
		// Reactive ref simulant les prompts existants
		prompts: ref([
			{ id: "resume", label: "Résume" },
			{ id: "explain", label: "C'est quoi" },
		]),
		// computed simulant le filtered prompts, ici vide pour simplifier
		normalPrompts: computed(() => []),
		// États réactifs pour simuler les flags du composant
		isEdit: ref(false),
		isDelete: ref(false),
		modalRef: ref(null),
		newPromptName: ref(""),
		newPromptText: ref(""),
		// Injection du spy dans le composable
		handlePromptClick: handlePromptClickSpy,
		// Mocks vides pour les autres fonctions utilisées par le composant
		toggleDelete: vi.fn(),
		openCreateModal: vi.fn(),
		closeModal: vi.fn(),
		addOrUpdatePrompt: vi.fn(),
		toggleEdit: vi.fn(),
		letsDelete: vi.fn(),
		letsEdit: vi.fn(),
	}),
}));

// --- Début des tests ---
describe("PromptsView.vue", () => {
	// Test : Vérifie que les boutons du composable s'affichent correctement
	it("affiche les boutons reçus du composable", () => {
		// Monte le composant en utilisant Vue Test Utils
		const wrapper = mount(PromptsView);

		// Vérifie que le bouton avec l'id "resume" existe dans le DOM
		expect(wrapper.find('[id="resume"]').exists()).toBe(true);

		// Vérifie que le bouton avec l'id "explain" existe dans le DOM
		expect(wrapper.find('[id="explain"]').exists()).toBe(true);
	});

	// Test : Vérifie que la fonction handlePromptClick est appelée quand on clique sur un bouton
	it("appelle handlePromptClick quand on clique sur un bouton", async () => {
		// Monte le composant
		const wrapper = mount(PromptsView);

		// Trigger un click sur le bouton "explain"
		await wrapper.find('[id="explain"]').trigger("click");

		// Vérifie que le spy a été appelé exactement une fois
		expect(handlePromptClickSpy).toHaveBeenCalledTimes(1);

		// Vérifie que le spy a été appelé avec le bon argument "explain"
		expect(handlePromptClickSpy).toHaveBeenCalledWith("explain");
	});
});
