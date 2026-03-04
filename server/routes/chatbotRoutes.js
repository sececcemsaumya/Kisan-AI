
const express = require('express');
const router = express.Router();
const { chatWithBot } = require('../controllers/chatbotController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, chatWithBot);

module.exports = router;
