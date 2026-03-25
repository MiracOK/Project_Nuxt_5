import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'myuser',
  password: 'mypassword',
  database: 'tp5',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export const db = pool;

// Create users table if not exists
export async function initDb() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      login VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL
    )
  `);
}

initDb().catch(console.error);
