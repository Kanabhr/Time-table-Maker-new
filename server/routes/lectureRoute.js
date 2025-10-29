const express = require('express');

const router = express.Router();

const { createLecture , updateLecture, deleteLecture , getAllLectures , getLectureById , getLecturesByTimeTable , getActiveLectures , getInactiveLectures} = require('../controllers/lectureController');

const {isAuthorization , isAdmin , isTeacher ,isGuest } = require("../middleware/AuthZ");


router.post("/CreateLecture",isAuthorization,isTeacher,createLecture);
router.put("/UpdateLecture/:lectureId", isAuthorization, isTeacher, updateLecture);
router.delete("/DeleteLecture/:lectureId", isAuthorization, isTeacher, deleteLecture);
router.get("/GetAllLectures", isAuthorization, isTeacher, getAllLectures);
router.get("/GetLectureById/:lectureId", isAuthorization, isTeacher, getLectureById);
router.get("/GetLecturesByTimeTable/:timeTableId", isAuthorization, isTeacher, getLecturesByTimeTable);
router.get("/GetActiveLectures", isAuthorization, isTeacher, getActiveLectures);
router.get("/GetInactiveLectures", isAuthorization, isTeacher, getInactiveLectures);




module.exports = router;
