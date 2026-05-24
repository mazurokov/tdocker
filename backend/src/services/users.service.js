const pool = require('../db/pool')

exports.getAllUsers = async () => {
  const result = await pool.query('SELECT * FROM users ORDER BY id ASC')
  return result.rows
}

exports.getUserById = async (id) => {
  const result = await pool.query(
    'SELECT * FROM users WHERE id = $1',
    [id]
  )
  return result.rows[0]
}

exports.createUser = async (name) => {
  const result = await pool.query(
    'INSERT INTO users(name) VALUES($1) RETURNING *',
    [name]
  )
  return result.rows[0]
}

exports.deleteUser = async (id) => {
  await pool.query('DELETE FROM users WHERE id = $1', [id])
}