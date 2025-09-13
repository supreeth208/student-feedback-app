const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authCtrl = require('../controllers/authController');
const auth = require('../middlewares/authMiddleware');

router.post('/signup', [
  body('name').notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isStrongPassword({ minLength:8, minSymbols:1, minNumbers:1, minLowercase:1 }).withMessage('Password too weak')
], authCtrl.signup);

router.post('/login', [ body('email').isEmail(), body('password').notEmpty() ], authCtrl.login);

router.get('/me', auth, authCtrl.getMe);
router.put('/me', auth, authCtrl.updateProfile);
router.put('/me/change-password', auth, authCtrl.changePassword);

module.exports = router;
