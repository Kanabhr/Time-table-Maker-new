const express = require('express');

const router = express.Router();

const { createBuildingData ,updateBuildingData , getAllBuildingData , getSingleBuildingData , deleteBuildingData} = require('../controllers/buildingController');

// const {isAuthorization , isAdmin , isUser ,isGuest } = require("../middleware/AuthZ");
const {isAuthorization ,isAdmin, isStudent , isTeacher  } = require("../middleware/AuthZ");

router.post("/createBuilding",isAuthorization,isAdmin,createBuildingData);
router.put("/updateBuilding/:id",isAuthorization,isAdmin,updateBuildingData);
router.get("/getAllBuildings",getAllBuildingData);
router.get("/getSingleBuilding/:id",getSingleBuildingData);
router.delete("/deleteBuilding/:id",isAuthorization,isAdmin,deleteBuildingData);



module.exports = router;
