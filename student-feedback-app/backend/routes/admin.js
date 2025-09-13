const express = require('express');
const router = express.Router();
const adminCtrl = require('../controllers/adminController');
const auth = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

router.get('/dashboard', auth, admin, adminCtrl.dashboard);
router.get('/students', auth, admin, adminCtrl.listStudents);
router.post('/students/:id/block', auth, admin, adminCtrl.toggleBlockStudent);
router.delete('/students/:id', auth, admin, adminCtrl.deleteStudent);
router.get('/feedback/export', auth, admin, adminCtrl.exportFeedback);

module.exports = router;
