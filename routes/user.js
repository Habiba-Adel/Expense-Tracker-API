const express = require('express');
const router = express.Router();

const {
  signup,
  signin
} = require('../controllers/user');

router.post('/register', signup);

router.post('/login', signin);

module.exports = router;
