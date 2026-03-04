
const express = require('express');
const router = express.Router();
const { getDocumentChecklist } = require('../controllers/documentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:schemeId', protect, getDocumentChecklist);

module.exports = router;
