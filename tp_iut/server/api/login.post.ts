import { db } from '../utils/db';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { login, password } = body;

  if (!login || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Login et mot de passe requis'
    });
  }

  const [rows]: any = await db.query(
    'SELECT * FROM users WHERE login = ? AND password = ?',
    [login, password]
  );

  if (rows.length === 0) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Identifiants incorrects'
    });
  }

  const user = rows[0];

  // Stockage des informations dans la session via @sidebase/nuxt-session
  // On sauvegarde que le login pour des raisons simples de sécurité dans cet exercice
  event.context.session.user = { login: user.login };

  return { success: true, message: 'Connecté avec succès' };
});
