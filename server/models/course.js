const mongoose = require('mongoose');
const User = require("./user")
require('dotenv').config();


const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Course name is required'],
        unique: true,
        trim: true,
        maxlength: [100, 'Course name cannot exceed 100 characters']
    },
    semester: {
        type: String,
        required: [true, 'Semester is required'],
        enum: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
    },
    year: {
        type: Number,
        required: [true, 'Year is required'],
        min: [2025, 'Year must be at least 2000'],
        max: [2100, 'Year cannot exceed 2100']
    },
    teachers: {
        type: [mongoose.Schema.Types.Mixed],
        required: false,
        validate: {
            validator: function (arr) {
                return arr.every(item =>
                    (item instanceof mongoose.Types.ObjectId) ||
                    (typeof item === 'string')
                );
            },
            message: 'Each teacher must be either an ObjectId or a String'
        }
    },
    subjects: {
        type: [{
            subjectName: {
                type: String,
                required: true,
                trim: true
            },
            courseCode: {
                type: String,
                required: true,
                trim: true,
                unique: true
            },
            teacherId: {
                type: [mongoose.Schema.Types.Mixed],
                required: false,
                validate: {
                    validator: function (item) {
                        return (item instanceof mongoose.Types.ObjectId) || (typeof item === 'string');
                    },
                    message: 'teacherId must be either an ObjectId or a String'
                }
            }
        }],
        required: false
    }
});

module.exports = mongoose.models.Course || mongoose.model('Course', courseSchema);
