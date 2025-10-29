const Course = require('../models/course');
const User = require('../models/user');
const Building = require('../models/building');
const TimeTable = require("../models/timeTable")
const Classroom = require('../models/Classroom');
const Class = require("../models/class");


exports.createCourse = async (req, res) => {
    try {
        const { name, semester, year } = req.body;
        const course = new Course({
            name,
            semester,
            year
        });
        await course.save();
        res.status(201).json({
            success: true,
            data: course
        });
    } catch (error) {
        console.log("error in createCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// add teachers to course
exports.addTeachersToCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { teachers } = req.body; // array of teacherID
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // check and add each teacher
        teachers.forEach(teacher => {
            if (!course.teachers.includes(teacher)) {
                course.teachers.push(teacher);
            }
        });
        await course.save();
        res.status(200).json({
            success: true,
            data: course
        });
    }
    catch (error) {
        console.log("error in addTeachersToCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// remove teachers from course
exports.removeTeachersFromCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { teachers } = req.body; // array of teacherID
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // check and remove each teacher
        teachers.forEach(teacher => {
            course.teachers.pull(teacher);
        });
        await course.save();
        res.status(200).json({
            success: true,
            data: course
        });
    }
    catch (error) {
        console.log("error in removeTeachersToCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}
// add subjects to course
exports.addSubjectsToCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { subjects } = req.body;
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // check and add each subject
        subjects.forEach(subject => {
            const exists = course.subjects.some(sub => sub.courseCode === subject.courseCode);
            if (!exists) {
                course.subjects.push(subject);
            }
        });
        await course.save();
        res.status(200).json({
            success: true,
            data: course
        });
    }
    catch (error) {
        console.log("error in addSubjectsToCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// remove subjects from course
exports.removeSubjectsFromCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { subjects } = req.body; // array of courseCode
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // check and remove each subject
        // yaha problem aa sakti ha
        subjects.forEach(courseCode => {
            course.subjects = course.subjects.filter(sub => sub.courseCode !== courseCode);
        });
        await course.save();
        res.status(200).json({
            success: true,
            data: course
        });
    }
    catch (error) {
        console.log("error in removeSubjectsFromCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// adding teacher into subjects 
exports.addTeachersAndSubjectsToCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { teacherId, courseCode } = req.body;
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // find subjects where code matches and update teacherId
        course.subjects.forEach(subject => {
            if (subject.courseCode === courseCode) {
                //push teacherId into subject.teacherId array
                if (!subject.teacherId.includes(teacherId)) {
                    subject.teacherId.push(teacherId);
                }
            }
        });
        await course.save();
        res.status(200).json({
            success: true,
            data: course
        });
    }
    catch (error) {
        console.log("error in addTeachersAndSubjectsToCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// removing teacher from subjects
exports.removeTeachersFromSubjectsInCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { teacherId, courseCode } = req.body;
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        // find subjects where code matches and update teacherId
        course.subjects.forEach(subject => {
            if (subject.courseCode === courseCode) {
                // remove teacherId from subject.teacherId array
                subject.teacherId.pull(teacherId);
            }
        });
        await course.save();
        res.status(200).json({
            success: true,
            data: course
        });
    }
    catch (error) {
        console.log("error in removeTeachersFromSubjectsInCourse", error);
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}