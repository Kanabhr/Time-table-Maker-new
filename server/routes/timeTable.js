const express = require('express');

const router = express.Router();

const { createTimeTable, updateTimeTable , deleteTimeTable, getAllTimeTables , getTimeTableById , getActiveTimeTables , getInactiveTimeTables , getTimeTablesByCourseName , getTimeTablesByShift , getTimeTablesByCreatedByUser} = require('../controllers/timeTableController');

const {isAuthorization , isAdmin , isTeacher ,isGuest } = require("../middleware/AuthZ");

router.post("/CreateTimeTable",isAuthorization,isTeacher,createTimeTable);
router.put("/UpdateTimeTable/:timeTableId", isAuthorization, isTeacher, updateTimeTable);
router.delete("/DeleteTimeTable/:timeTableId", isAuthorization, isTeacher, deleteTimeTable);
router.get("/GetAllTimeTables", isAuthorization, isTeacher, getAllTimeTables);
router.get("/GetTimeTableById/:timeTableId", isAuthorization, isTeacher, getTimeTableById);
router.get("/GetActiveTimeTables", isAuthorization, isTeacher, getActiveTimeTables);
router.get("/GetInactiveTimeTables", isAuthorization, isTeacher, getInactiveTimeTables);
router.get("/GetTimeTablesByCourseName/:courseName", isAuthorization, isTeacher, getTimeTablesByCourseName);
router.get("/GetTimeTablesByCreatedByUser/:shift", isAuthorization, isTeacher, getTimeTablesByCreatedByUser);
router.get("/GetTimeTablesByShift", isAuthorization, isTeacher, getTimeTablesByShift);




module.exports = router;
