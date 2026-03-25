const nodemailer = require("nodemailer");
const hbs = require("nodemailer-express-handlebars");
const path = require("path");
const html_to_pdf = require("html-pdf-node");
const fs = require("fs");

const { statusCodes } = require("../response/httpstatuscodes");

class NotificationService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.user || "your_email@gmail.com",
        pass: process.env.pass || "your_app_password",
      },
    });

    if (!process.env.user || process.env.user === "your_email@gmail.com") {
      console.warn("⚠️ Warning: EMAIL configuration (user/pass) is not set in Notification Service .env.");
    }

    this.transporter.use(
      "compile",
      hbs({
        viewEngine: {
          extname: ".hbs",
          partialsDir: path.resolve(__dirname, "../template"),
          defaultLayout: false,
        },
        viewPath: path.resolve(__dirname, "../template"),
        extName: ".hbs",
      })
    );
  }

  async sendTicketService(email, bookingData) {
    try {
      if (!email || !bookingData) {
        return {
          status: false,
          statusCode: statusCodes.HTTP_BAD_REQUEST,
          message: "Email and booking data are required",
          data: [],
        };
      }

      const ticketPath = path.resolve(__dirname, `../template/ticket.hbs`);
      const hbsTemplate = fs.readFileSync(ticketPath, "utf-8");
      
      const handlebars = require("handlebars");
      const template = handlebars.compile(hbsTemplate);
      const htmlContent = template(bookingData);

      const options = { format: 'A4' };
      const file = { content: htmlContent };

      console.log(`Generating PDF for Ticket PNR: ${bookingData.booking.pnr_number}...`);
      const pdfBuffer = await html_to_pdf.generatePdf(file, options);
      console.log("PDF generated successfully.");

      console.log(`Sending email to ${email}...`);
      await this.transporter.sendMail({
        to: email,
        subject: `Ticket Confirmation - PNR: ${bookingData.booking.pnr_number}`,
        template: "ticket",
        context: bookingData,
        attachments: [
          {
            filename: `Ticket_${bookingData.booking.pnr_number}.pdf`,
            content: pdfBuffer,
          },
        ],
      });
      console.log("Email sent successfully!");

      return {
        status: true,
        statusCode: statusCodes.HTTP_OK,
        message: "Ticket sent successfully with PDF attachment",
        data: [],
      };
    } catch (error) {
      console.error("Error in Notification Service:", error);
      return {
        status: false,
        statusCode: statusCodes.HTTP_INTERNAL_SERVER_ERROR,
        message: error.message,
        data: [],
      };
    }
  }
}

module.exports = new NotificationService();