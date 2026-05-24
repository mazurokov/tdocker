const router = require('express').Router()
const usersController = require('../controllers/users.controller')

router.get('/', usersController.getAllUsers)
router.get('/:id', usersController.getUserById)
router.post('/', usersController.createUser)
router.delete('/:id', usersController.deleteUser)

module.exports = router