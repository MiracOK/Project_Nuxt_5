<script setup>
const login = ref('')
const password = ref('')
const errorMsg = ref('')

async function handleSubmit() {
  try {
    errorMsg.value = ''
    await $fetch('/api/register', {
      method: 'POST',
      body: {
        login: login.value,
        password: password.value
      }
    })
    
    // Inscription réussie, on redirige vers le login
    navigateTo('/login')
  } catch (err) {
    errorMsg.value = err.data?.statusMessage || 'Une erreur est survenue'
  }
}
</script>

<template>
  <div>
    <h1>Création de compte</h1>
    
    <div v-if="errorMsg" style="color: red;">
      {{ errorMsg }}
    </div>

    <form @submit.prevent="handleSubmit">
      <div>
        <label for="login">Login :</label>
        <input id="login" type="text" v-model="login" required />
      </div>
      <div>
        <label for="password">Mot de passe :</label>
        <input id="password" type="password" v-model="password" required />
      </div>
      <button type="submit">Créer le compte</button>
    </form>
    
    <div style="margin-top: 20px;">
      <NuxtLink to="/login">J'ai déjà un compte, me connecter</NuxtLink>
    </div>
  </div>
</template>