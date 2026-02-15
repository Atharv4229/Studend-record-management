const asyncHandler = require('express-async-handler');
const Attendance = require('../models/Attendance');

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Private
const markAttendance = asyncHandler(async (req, res) => {
    const { studentId, date, status } = req.body;

    if (!studentId || !date || !status) {
        res.status(400);
        throw new Error('Please add all fields');
    }

    // Check if attendance already marked for this student on this date
    const existingAttendance = await Attendance.findOne({
        student: studentId,
        date: date,
    });

    if (existingAttendance) {
        // Update existing
        existingAttendance.status = status;
        const updatedAttendance = await existingAttendance.save();
        res.status(200).json(updatedAttendance);
    } else {
        // Create new
        const attendance = await Attendance.create({
            student: studentId,
            date,
            status,
        });
        res.status(201).json(attendance);
    }
});

// @desc    Get all attendance records
// @route   GET /api/attendance
// @access  Private
const getAttendance = asyncHandler(async (req, res) => {
    const attendance = await Attendance.find().populate('student', 'name rollNum');
    res.status(200).json(attendance);
});

module.exports = {
    markAttendance,
    getAttendance,
};
