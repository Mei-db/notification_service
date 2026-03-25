const express = require("express");
const router = express.Router();
const sendEmailController = require("../controller/sendemailcontroller");
router.post("/send-mail", sendEmailController.sendMailController);
router.post("/send-ticket", sendEmailController.sendTicketController);
module.exports = router;
