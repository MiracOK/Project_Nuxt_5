export default defineEventHandler(async (event) => {
  // On efface l'utilisateur de la session pour la déconnexion
  event.context.session.user = null
  return { success: true }
})