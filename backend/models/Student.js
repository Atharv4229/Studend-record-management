const mongoose = require('mongoose');

const studentSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
    },
    rollNum: {
        type: String,
        required: [true, 'Please add a roll number'],
        unique: true,
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
    },
    phone: {
        type: String,
        required: [true, 'Please add a phone number'],
    },
    course: {
        type: String,
        required: [true, 'Please add a course'],
    },
    year: {
        type: String,
        required: [true, 'Please add a year'],
    },
    marks: {
        type: Number,
        required: [true, 'Please add marks'],
    },
}, {
    timestamps: true,
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
