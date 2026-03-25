const express = require("express");
const router = express.Router();

const sendSMSController = require("../controller/sendsmscontroller");

router.post("/send-mobile-otp", sendSMSController.sendMobileOTP);

module.exports = router;
