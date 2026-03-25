require("dotenv").config();

const express = require("express");

const mailRoutes = require("./routes/sendemailroutes");
const smsRoute = require("./routes/sendsmsroutes");

const app = express();

app.use(express.json());

app.use("/notification/email", mailRoutes);

app.use("/notification/sms", smsRoute);

app.listen(process.env.PORT, () => {
  console.log(`Notification service running on port ${process.env.PORT}`);
});
