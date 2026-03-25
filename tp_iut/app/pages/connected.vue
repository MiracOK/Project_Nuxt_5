<script setup>
// On applique le middleware qu'on a créé (auth.ts) pour protéger cette page
definePageMeta({
  middleware: ["auth"]
})

const { session, reset } = await useSession()

async function handleLogout() {
  await $fetch('/api/logout', { method: 'POST' })
  // On remet la session à zéro sur le client
  await reset()
  // Redirection forcée
  navigateTo('/login')
}
</script>

<template>
  <div>
    <h1>Page Connecté</h1>
    <p>Bienvenue {{ session.user?.login || "utilisateur" }} !</p>
    
    <button @click="handleLogout">Déconnexion</button>
  </div>
</template>