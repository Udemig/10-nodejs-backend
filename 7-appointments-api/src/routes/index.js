const express = require("express");
const {getAllAppointments,getOneAppointment,createAppointment,updateAppointment,deleteAppointment} = require("../controllers")

const router = express.Router();

router.get("/", getAllAppointments);
router.post("/", createAppointment);
router.get("/:id", getOneAppointment);
router.patch("/:id", updateAppointment);
router.delete("/:id", deleteAppointment);

module.exports = router;
