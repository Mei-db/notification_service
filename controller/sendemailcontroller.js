const sendMailService = require("../service/sendemaiservice");
const mailTicketService = require("../service/mailticketservice");

class SendEmailController {
  async sendMailController(req, res) {
    const { email, otp, content, subject } = req.body;

    const result = await sendMailService.sendMailService(email, content || otp, subject);

    if (!result.status) {
      return res.status(500).json(result);
    }

    return res.status(200).json(result);
  }

  async sendTicketController(req, res) {
    const { email, bookingData } = req.body;

    const result = await mailTicketService.sendTicketService(email, bookingData);

    if (result.status) {
      return res.status(200).json(result);
    }

    return res.status(result.statusCode || 500).json(result);
  }
}

module.exports = new SendEmailController();
