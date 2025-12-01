<script setup>
import PromptButton from "./PromptButton.vue";
import { usePrompts } from "@/composables/usePrompts";
import { computed } from "vue";

// 2. Appelez le composable pour récupérer TOUT ce dont vous avez besoin
const {
	// États
	modalRef,
	newPromptName,
	newPromptText,
	isEdit,
	isDelete,
	// Fonctions
	openCreateModal,
	closeModal,
	addOrUpdatePrompt,
	prompts,
	toggleEdit,
	toggleDelete,
	handlePromptClick,
	letsDelete,
	letsEdit,
} = usePrompts();

// 3. Le computed fonctionne maintenant correctement car `prompts` est une ref
const normalPrompts = computed(() =>
	prompts.value.filter((p) => p.id !== "create")
);
</script>

<template>
	<div class="hero bg-base-200 min-h-screen">
		<div
			class="hero-content text-center bg-gray-800 rounded-xl overflow-x-auto"
		>
			<div class="max-w-md flex flex-col">
				<h1 class="text-3xl font-bold">Prompts</h1>
				<div class="divider"></div>

				<section class="flex gap-2.5 max-w-96 max-h-52 flex-wrap">
					<PromptButton
						v-for="item in normalPrompts"
						:key="item.id"
						:id="item.id"
						:label="item.label"
						:color="item.color"
						@click="handlePromptClick"
					/>

					<!-- BOUTON CREER → OUVRE LA MODALE -->
					<PromptButton
						id="create"
						label="Créer"
						color="btn-outline"
						@click="openCreateModal"
					/>
				</section>

				<!-- Divider -->
				<div class="divider"></div>

				<!-- Dernier field -->
				<section class="flex gap-3 justify-between items-center">
					<a :href="'#'" class="underline ml-12">Go to Setup</a>
					<!-- CHECKBOX -->
					<section class="flex gap-2.5">
						<div
							class="flex flex-col bg-gray-600/10 p-1.5 px-4 rounded-xl gap-1.5"
						>
							<label for="delete" class="font-extrabold text-sm">Edit</label>
							<input
								type="checkbox"
								class="toggle"
								v-model="isEdit"
								@change="toggleEdit"
							/>
						</div>
						<div
							class="flex flex-col bg-red-600/10 p-1.5 px-4 rounded-xl gap-1.5"
						>
							<label for="delete" class="font-extrabold text-sm">Delete</label>
							<input
								type="checkbox"
								class="toggle toggle-error"
								v-model="isDelete"
								@change="toggleDelete"
							/>
						</div>
					</section>
				</section>
			</div>
		</div>
	</div>

	<!-- 🌟 MODALE DAISYUI -->
	<dialog ref="modalRef" class="modal">
		<div class="modal-box">
			<h3 class="text-lg font-bold">Créer un nouveau prompt</h3>

			<div class="py-4 flex flex-col gap-3">
				<input
					v-model="newPromptName"
					type="text"
					placeholder="Nom du bouton"
					class="input input-bordered w-full"
				/>

				<textarea
					v-model="newPromptText"
					placeholder="Texte associé (optionnel)"
					class="textarea textarea-bordered w-full"
					rows="4"
				></textarea>
			</div>

			<div class="modal-action">
				<button class="btn" @click="closeModal">Annuler</button>
				<button class="btn btn-primary" @click="addOrUpdatePrompt">
					Créer
				</button>
			</div>
		</div>
	</dialog>
</template>
