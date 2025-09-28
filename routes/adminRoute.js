const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');


// route admin
router.post('/create-api-key', adminController.createApiKey);
router.get('/all-users-key', adminController.allUsersKey);

module.exports = router;