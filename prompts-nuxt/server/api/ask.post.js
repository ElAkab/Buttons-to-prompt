// server/api/ask.post.js
export default defineEventHandler(async (event) => {
	// Pour lire le corps de la requête POST
	const body = await readBody(event);

	console.log("Requête reçue sur le backend Nuxt avec le corps :", body);

	// Pour l'instant, on renvoie une réponse simple
	return {
		success: true,
		message: "Prompt reçu !",
		prompt_recu: body.prompt,
	};
});
