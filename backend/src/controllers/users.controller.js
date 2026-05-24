const usersService = require('../services/users.service')

exports.getAllUsers = async (req, res) => {
  try {
    const users = await usersService.getAllUsers()
    res.json(users)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.getUserById = async (req, res) => {
  try {
    const user = await usersService.getUserById(req.params.id)
    if (!user) return res.status(404).json({ error: 'User not found' })

    res.json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.createUser = async (req, res) => {
  try {
    const { name } = req.body
    const user = await usersService.createUser(name)

    res.status(201).json(user)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

exports.deleteUser = async (req, res) => {
  try {
    await usersService.deleteUser(req.params.id)
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}