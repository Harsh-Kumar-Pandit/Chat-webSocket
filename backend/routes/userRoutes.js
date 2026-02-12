const express = require('express');
const { registerUser, authUser } = require('../controllers/userControllers');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/register', upload.single('pic'), registerUser);

router.post('/login', authUser);

module.exports = router;
