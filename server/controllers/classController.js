const User = require('../models/user');
const Building = require('../models/building');
const TimeTable = require("../models/timeTable")
const Classroom = require('../models/Classroom');
const Class = require("../models/class");


exports.createClass = async (req, res) => {
    try{
        const { name, semester, year, section, strength, timeTable, isActive } = req.body;
        const userId = req.user._id;

        // Check if the timeTable exists
        const existingTimeTable = await TimeTable.findById(timeTable);
        if (!existingTimeTable) {
            return res.status(404).json({
                success: false,
                data: "TimeTable not found",
            });
        }

        const classes = new Class({
            // name,
            // semester,
            // year,
            createdBy: userId,
            section,
            strength,
            timeTable: existingTimeTable._id,
            isActive,
            createdBy: userId
        });

        await classes.save();

        res.status(201).json({
            success: true,
            data: classes
        });
    }
    catch(error){
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}

// update classes
exports.updateClass = async (req, res) => {
    try {
        const { classId } = req.params;
        const { name, semester, year, section, strength, timeTable, isActive } = req.body;
        const userId = req.user._id;
        const classes = await Class.findById(classId);
        if (!classes) {
            return res.status(404).json({
                success: false,
                data: "classes not found",
            });
        }
        // Check if the timeTable exists
        // const existingTimeTable = await TimeTable.findById(timeTable);
        // if (!existingTimeTable) {
        //     return res.status(404).json({
        //         success: false,
        //         data: "TimeTable not found",
        //     });
        // }
        // course.name = name || course.name;
        // course.semester = semester || course.semester;
        // course.year = year || course.year;
        classes.section = section || course.section;
        classes.strength = strength || course.strength;
        classes.timeTable = timeTable || course.timeTable;
        classes.isActive = isActive !== undefined ? isActive : course.isActive;
        classes.updatedBy = userId;
        await classes.save();
        res.status(200).json({
            success: true,
            data: classes
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// delete classes
exports.deleteClass = async (req, res) => {
    try {
        const { classId } = req.params;
        const classes = await Class.findById(classId);
        if (!classes) {
            return res.status(404).json({
                success: false,
                data: "classes not found",
            });
        }
        await classes.remove();
        res.status(200).json({
            success: true,
            data: "classes deleted successfully"
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// get all classes
exports.getAllClass = async (req, res) => {
    try {
        const classes = await Class.find().populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: classes
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// get classes by id
exports.getClassById = async (req, res) => {
    try {
        const { classId } = req.params;
        const classes = await Class.findById(classId).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        if (!classes) {
            return res.status(404).json({
                success: false,
                data: "Course not found",
            });
        }
        res.status(200).json({
            success: true,
            data: classes
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",

                message: error.message
            });
    }
};

// get classes by user
exports.getclassByUser = async (req, res) => {
    try {
        const userId = req.user._id;
        const classes = await Class.find({ createdBy: userId }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: classes
        });
    } catch (error) {

        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};
// get classes by semester and year
exports.getclassBySemesterAndYear = async (req, res) => {
    try {
        const { semester, year } = req.params;
        const classes = await Class.find({ semester, year }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: classes
        });
    }
    catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};
// get active courses
exports.getActiveclass = async (req, res) => {
    try {
        const classes = await Class.find({ isActive: true }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: classes
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
};

// get inactive courses
exports.getInactiveclass = async (req, res) => {
    try {
        const classes = await Class.find({ isActive: false }).populate('timeTable').populate('createdBy', 'name email').populate('updatedBy', 'name email');
        res.status(200).json({
            success: true,
            data: classes
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                data: "internal error",
                message: error.message
            });
    }
}


