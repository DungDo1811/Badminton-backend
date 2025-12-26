const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/authmiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);

router.get('/getUsers', verifyToken, userController.getAllUsers);

module.exports = router;