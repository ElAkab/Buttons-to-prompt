<script setup>
defineProps({
	label: String,
	id: String,
	color: String,
});

defineEmits(["click"]);
</script>

<template>
	<button
		:id="id"
		class="btn btn-soft"
		:class="color"
		@click="$emit('click', id)"
	>
		{{ label }}
	</button>
</template>
