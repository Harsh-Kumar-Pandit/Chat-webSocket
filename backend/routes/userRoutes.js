const express = require('express');
const { registerUser, authUser, allUsers } = require('../controllers/userControllers');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', upload.single('pic'), registerUser);

router.post('/login', authUser);
router.get("/",protect, allUsers);

module.exports = router;
