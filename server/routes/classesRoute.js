const express = require('express');

const router = express.Router();

const { createClass , updateClass , getAllClass , getClassByBuilding , deleteClass } = require('../controllers/classroomController');

const {isAuthorization ,isAdmin, isStudent , isTeacher  } = require("../middleware/AuthZ");

router.post("/createClassroom",isAuthorization , isAdmin, createClass);
router.put("/updateClassroom/:id",isAuthorization , isAdmin, updateClass);
router.get("/getAllClassroom",isAuthorization , getAllClass);
router.get("/getClassByBuilding/:buildingId",isAuthorization , getClassByBuilding);
router.delete("/deleteClassroom/:id",isAuthorization , isAdmin, deleteClass);

module.exports = router;
