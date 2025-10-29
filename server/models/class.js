const mongoose = require('mongoose');
const timeTable = require('./timeTable');

require('dotenv').config();

const classSchema = new mongoose.Schema({
    // name: {
    //     type: String,
    //     required: [true, 'Course name is required'],
    //     unique: true,
    //     trim: true,
    //     maxlength: [100, 'Course name cannot exceed 100 characters']
    // },
    // semester: {
    //     type: String,
    //     required: [true, 'Semester is required'],
    //     enum: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
    // },
    // year: {
    //     type: Number,
    //     required: [true, 'Year is required'],
    //     min: [2025, 'Year must be at least 2000'],
    //     max: [2100, 'Year cannot exceed 2100']
    // },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },
    section: {
        type: String,
        required: [true, 'Section is required'],
        enum: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
    },
    strength: {
        type: Number,
        required: [true, 'Course strength is required'],
        min: [1, 'Course strength must be at least 1'],
        max: [60, 'Course strength cannot exceed 500']
    },
    classCoordinator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    timeTable: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TimeTable',
        required: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.models.Class || mongoose.model('Class', classSchema);


