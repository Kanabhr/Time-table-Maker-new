const express = require('express');

const router = express.Router();

const { createCourse ,addTeachersToCourse , removeTeachersFromCourse , addSubjectsToCourse, removeSubjectsFromCourse , addTeachersAndSubjectsToCourse , removeTeachersFromSubjectsInCourse  } = require('../controllers/courseController');

// const {isAuthorization , isAdmin , isTeacher ,isGuest } = require("../middleware/AuthZ");
const {isAuthorization ,isAdmin, isStudent , isTeacher  } = require("../middleware/AuthZ");

// create course
router.post('/createCourse', isAuthorization , isAdmin , createCourse);
router.post('/addTeachersToCourse/:courseId', isAuthorization , isAdmin , addTeachersToCourse);
router.post('/removeTeachersFromCourse/:courseId', isAuthorization , isAdmin , removeTeachersFromCourse);
router.post('/addSubjectsToCourse/:courseId', isAuthorization , isAdmin , addSubjectsToCourse);
router.post('/removeSubjectsFromCourse/:courseId', isAuthorization , isAdmin , removeSubjectsFromCourse);
router.post('/addTeachersAndSubjectsToCourse/:courseId', isAuthorization , isAdmin , addTeachersAndSubjectsToCourse);
router.post('/removeTeachersFromSubjectsInCourse/:courseId', isAuthorization , isAdmin , removeTeachersFromSubjectsInCourse);


module.exports = router;
