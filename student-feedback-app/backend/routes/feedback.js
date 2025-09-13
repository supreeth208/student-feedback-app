const express = require('express');
const router = express.Router();
const feedbackCtrl = require('../controllers/feedbackController');
const auth = require('../middlewares/authMiddleware');

router.post('/', auth, feedbackCtrl.createFeedback);
router.get('/me', auth, feedbackCtrl.getMyFeedback);
router.put('/:id', auth, feedbackCtrl.updateFeedback);
router.delete('/:id', auth, feedbackCtrl.deleteFeedback);

module.exports = router;
