const express = require('express');

const router = express.Router();

const { createLab ,updateLab , deleteLab , getAllLabs , getLabById , getLabsByBuilding, getActiveLabs ,getInactiveLabs } = require('../controllers/labController');

// const {isAuthorization , isAdmin , isTeacher ,isGuest } = require("../middleware/AuthZ");
const {isAuthorization ,isAdmin, isStudent , isTeacher  } = require("../middleware/AuthZ");

router.post("/CreateLab",isAuthorization,isAdmin,createLab);
router.put("/UpdateLab/:labId", isAuthorization, isAdmin, updateLab);
router.delete("/DeleteLab/:labId", isAuthorization, isAdmin, deleteLab);
router.get("/GetAllLabs", isAuthorization, getAllLabs);
router.get("/GetLabById/:labId", isAuthorization, getLabById);
router.get("/GetLabsByBuilding/:buildingId", isAuthorization,  getLabsByBuilding);
router.get("/GetActiveLabs", isAuthorization, getActiveLabs);
router.get("/GetInactiveLabs", isAuthorization, getInactiveLabs);   




module.exports = router;
