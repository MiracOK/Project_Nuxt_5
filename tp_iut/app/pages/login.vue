<script setup>
const loginInput = ref('')
const passwordInput = ref('')
const errorMsg = ref('')
const { refresh } = await useSession()

async function handleLogin() {
  try {
    errorMsg.value = ''
    await $fetch('/api/login', {
      method: 'POST',
      body: {
        login: loginInput.value,
        password: passwordInput.value
      }
    })
    
    // On force la session à se rafraîchir pour que auth middleware prenne en compte l'utilisateur stocké
    await refresh()

    // Navigation vers la page connecté
    navigateTo('/connected')
  } catch (err) {
    errorMsg.value = err.data?.statusMessage || 'Identifiants incorrects'
  }
}
</script>

<template>
  <div>
    <h1>Connexion</h1>
    
    <div v-if="errorMsg" style="color: red;">
      {{ errorMsg }}
    </div>

    <form @submit.prevent="handleLogin">
      <div>
        <label for="login">Login :</label>
        <input id="login" type="text" v-model="loginInput" required />
      </div>
      <div>
        <label for="password">Mot de passe :</label>
        <input id="password" type="password" v-model="passwordInput" required />
      </div>
      <button type="submit">Se connecter</button>
    </form>
    
    <div style="margin-top: 20px;">
      <NuxtLink to="/register">Je n'ai pas de compte, m'inscrire</NuxtLink>
    </div>
  </div>
</template>