const notificationService = require("../service/mailticketservice");

const {
  sendErrorResponse,
  sendSuccessResponse,
} = require("../response/response");

class NotificationController {
  async sendTicket(req, res) {
    const { email, bookingData } = req.body;

    const result = await notificationService.sendTicketService(
      email,
      bookingData
    );

    if (!result.status) {
      return sendErrorResponse(
        req,
        res,
        result.statusCode,
        result.message,
        result.data
      );
    }

    return sendSuccessResponse(
      req,
      res,
      result.statusCode,
      result.message,
      result.data
    );
  }
}

module.exports = new NotificationController();