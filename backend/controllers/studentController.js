const asyncHandler = require('express-async-handler');
const Student = require('../models/Student');

// @desc    Get all students
// @route   GET /api/students
// @access  Private
const getStudents = asyncHandler(async (req, res) => {
    const { keyword, course, year } = req.query;

    let query = {};

    if (keyword) {
        query.$or = [
            { name: { $regex: keyword, $options: 'i' } },
            { rollNum: { $regex: keyword, $options: 'i' } },
        ];
    }

    if (course) {
        query.course = course;
    }

    if (year) {
        query.year = year;
    }

    const students = await Student.find(query);

    res.status(200).json(students);
});

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Private
const getStudent = asyncHandler(async (req, res) => {
    const student = await Student.findById(req.params.id);

    if (!student) {
        res.status(404);
        throw new Error('Student not found');
    }

    res.status(200).json(student);
});

// @desc    Create new student
// @route   POST /api/students
// @access  Private
const createStudent = asyncHandler(async (req, res) => {
    const { name, rollNum, email, phone, course, year, marks } = req.body;

    if (!name || !rollNum || !email || !phone || !course || !year || !marks) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    const studentExists = await Student.findOne({ rollNum });

    if (studentExists) {
        res.status(400);
        throw new Error('Student with this roll number already exists');
    }

    const student = await Student.create({
        name,
        rollNum,
        email,
        phone,
        course,
        year,
        marks,
    });

    res.status(201).json(student);
});

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Private
const updateStudent = asyncHandler(async (req, res) => {
    const student = await Student.findById(req.params.id);

    if (!student) {
        res.status(404);
        throw new Error('Student not found');
    }

    const updatedStudent = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
        }
    );

    res.status(200).json(updatedStudent);
});

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Private
const deleteStudent = asyncHandler(async (req, res) => {
    const student = await Student.findById(req.params.id);

    if (!student) {
        res.status(404);
        throw new Error('Student not found');
    }

    await student.deleteOne();

    res.status(200).json({ id: req.params.id });
});

// @desc    Get marks summary
// @route   GET /api/students/marks-summary
// @access  Private
const getMarksSummary = asyncHandler(async (req, res) => {
    const students = await Student.find({});

    if (students.length === 0) {
        return res.status(200).json({
            totalStudents: 0,
            averageMarks: 0,
            highestMarks: 0,
            lowestMarks: 0,
        });
    }

    const totalStudents = students.length;
    const marks = students.map((s) => Number(s.marks));
    const totalMarks = marks.reduce((acc, curr) => acc + curr, 0);
    const averageMarks = (totalMarks / totalStudents).toFixed(2);
    const highestMarks = Math.max(...marks);
    const lowestMarks = Math.min(...marks);

    res.status(200).json({
        totalStudents,
        averageMarks,
        highestMarks,
        lowestMarks,
    });
});

module.exports = {
    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent,
    getMarksSummary,
};
