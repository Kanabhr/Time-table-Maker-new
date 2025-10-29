const express = require('express');

const router = express.Router();

const { createClass ,updateClass , deleteClass , getAllClass, getClassById , getclassByUser , getclassBySemesterAndYear , getActiveclass , getInactiveclass } = require('../controllers/courseController');

// const {isAuthorization , isAdmin , isTeacher ,isGuest } = require("../middleware/AuthZ");
const {isAuthorization ,isAdmin, isStudent , isTeacher  } = require("../middleware/AuthZ");

router.post("/CreateClass",isAuthorization , isTeacher, createClass);
router.put("/UpdateClass/:classId", isAuthorization, isTeacher, updateClass);
router.delete("/DeleteClass/:classId", isAuthorization, isTeacher, deleteClass);
router.get("/GetAllClass", isAuthorization, isTeacher, getAllClass);
router.get("/GetClassById/:classId", isAuthorization, isTeacher, getClassById);
router.get("/GetClassByUser", isAuthorization, isTeacher, getclassByUser);
router.get("/GetClassBySemesterAndYear/:semester/:year", isAuthorization, isTeacher, getclassBySemesterAndYear);
router.get("/GetActiveClass", isAuthorization, isTeacher, getActiveclass);
router.get("/GetInactiveClass", isAuthorization, isTeacher, getInactiveclass);

module.exports = router;
