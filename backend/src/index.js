const express = require('express')
const pool = require('./db')

const app = express()

app.get('/api/hello', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')

    res.json({
      message: 'Postgres connected!',
      time: result.rows[0],
    })
  } catch (err) {
    console.error(err)

    res.status(500).json({
      error: 'Database error',
    })
  }
})

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM users'
    )

    res.json(result.rows)
  } catch (err) {
    console.error(err)

    res.status(500).json({
      error: 'Database error',
    })
  }
})

app.listen(3000, '0.0.0.0', () => {
  console.log('Backend running on port 3000')
})