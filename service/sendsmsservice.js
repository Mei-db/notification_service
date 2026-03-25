const twilio = require("twilio");

const client = twilio(process.env.twilio_sid, process.env.twilio_token);

class SendSMSService {
  async sendSMS(phone, otp) {
    await client.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.twilio_phone,
      to: phone,
      // to: phone.slice(2)
    });
  }
}

module.exports = new SendSMSService();
