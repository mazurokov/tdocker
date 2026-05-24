const express = require('express')
const userRoutes = require('./routes/users.routes')

const app = express()

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'changed!' })
})

app.use('/api/users', userRoutes)

module.exports = app