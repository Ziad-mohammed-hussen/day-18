const express = require('express');
const { getAllUsers } = require('../controllers/User/getAllUsersController');
const router = express.Router();

router.get('/all', getAllUsers);

module.exports = router;