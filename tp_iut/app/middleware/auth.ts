export default defineNuxtRouteMiddleware(async (to, from) => {
  const { session } = await useSession()

  // On vérifie s'il y a un utilisateur dans la session
  if (!session.value?.user) {
    return navigateTo('/login')
  }
})