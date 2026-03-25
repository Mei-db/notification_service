const sendMail = require("../helper/sendemai");

class SendMailService {
  async sendMailService(email, content, subject) {
    try {
      await sendMail(email, content, subject);
      return {
        status: true,
        message: "Mail sent successfully",
      };
    } catch (error) {
      return {
        status: false,
        message: "Mail sending failed",
      };
    }
  }
}

module.exports = new SendMailService();
