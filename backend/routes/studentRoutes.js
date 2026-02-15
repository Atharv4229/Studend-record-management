const express = require('express');
const router = express.Router();
const {
    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent,
    getMarksSummary,
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/marks-summary').get(protect, getMarksSummary);
router.route('/').get(protect, getStudents).post(protect, createStudent);
router.route('/:id').delete(protect, deleteStudent).put(protect, updateStudent).get(protect, getStudent);

module.exports = router;
