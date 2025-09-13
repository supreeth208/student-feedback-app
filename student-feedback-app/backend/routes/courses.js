const express = require('express');
const router = express.Router();
const courseCtrl = require('../controllers/courseController');
const auth = require('../middlewares/authMiddleware');
const admin = require('../middlewares/adminMiddleware');

router.get('/', auth, courseCtrl.listCourses);
router.post('/', auth, admin, courseCtrl.createCourse);
router.put('/:id', auth, admin, courseCtrl.updateCourse);
router.delete('/:id', auth, admin, courseCtrl.deleteCourse);

module.exports = router;
