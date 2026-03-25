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

  try {
    const [result] = await db.query(
      'INSERT INTO users (login, password) VALUES (?, ?)',
      [login, password]
    );

    return { success: true, message: 'Compte créé avec succès' };
  } catch (error: any) {
    if (error.code === 'ER_DUP_ENTRY') {
      throw createError({
        statusCode: 409,
        statusMessage: 'Ce login existe déjà'
      });
    }
    throw createError({
      statusCode: 500,
      statusMessage: 'Erreur lors de la création du compte'
    });
  }
});
