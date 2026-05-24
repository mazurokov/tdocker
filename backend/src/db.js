// src/db.js
// const { Pool } = require('pg'); // імпортуємо PostgreSQL драйвер
// require('dotenv').config();      // щоб читати .env файл

// // Створюємо пул підключень до PostgreSQL
// const pool = new Pool({
//   host: process.env.DB_HOST,     // наприклад 'localhost'
//   port: process.env.DB_PORT,     // зазвичай 5432
//   user: process.env.DB_USER,     // наприклад 'postgres'
//   password: process.env.DB_PASSWORD, // твій пароль
//   database: process.env.DB_NAME      // твоя база, наприклад 'mydb'
// });

// // Експортуємо, щоб інші файли могли робити запити
// module.exports = pool;


const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
})

module.exports = pool