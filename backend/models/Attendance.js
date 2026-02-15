const mongoose = require('mongoose');

const attendanceSchema = mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Student',
    },
    date: {
        type: String, // Storing date as string "YYYY-MM-DD" for simplicity
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: ['Present', 'Absent'],
    },
}, {
    timestamps: true,
});

const Attendance = mongoose.model('Attendance', attendanceSchema);

module.exports = Attendance;
