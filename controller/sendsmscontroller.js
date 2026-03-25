const sendSMSService = require("../service/sendsmsservice");

class SendSMSController {
  async sendMobileOTP(req, res) {
    try {
      const { phone, otp } = req.body;

      await sendSMSService.sendSMS(phone, otp);

      res.json({
        message: "SMS sent successfully",
      });
    } catch (error) {
      res.status(500).json({
        message: "SMS failed",
        error: error.message,
      });
    }
  }
}

module.exports = new SendSMSController();
