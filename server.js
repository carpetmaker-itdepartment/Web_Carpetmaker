import express, { json, urlencoded } from "express";
import { createTransport } from "nodemailer";
import core from "cors";
// import path from "path";
// import { fileURLToPath } from "url";
// const { text } = require('body-parser');
// const { Next } = require('react-bootstrap/esm/PageItem');
const app = express();
const port = process.env.PORT || 194;

app.use(core());
app.use(json({ limit: "25mb" }));
app.use(urlencoded({ limit: "25mb" }));
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

function sendEmail({ email, name, message }) {
  return new Promise((resolve, reject) => {
    var transporter = createTransport({
      host: "mail.carpetmaker.co.th",
      port: 587,
      secure: false,
      auth: {
        user: "suraphong@carpetmaker.co.th",
        pass: "carpet@2024",
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const mail_configs = {
      from: "suraphong@carpetmaker.co.th",
      to: "suraphong@carpetmaker.co.th",
      subject: "Oder Carpet",
      html: `
        <p>Customer name: ${name}</p>
        <p>Email Address: ${email}</p>
        <p>Message: ${message}</p>
      `,
    };

    transporter.sendMail(mail_configs, function (error, info) {
      if (error) {
        console.log(error);
        return reject({ message: `An Error` });
      }
      alert("success");
      return resolve({ message: "Success" });
    });
  });
}

// localhost:5000/sendEmail

app.get("/", (req, res) => {
  sendEmail(req.query)
    .then((response) => response.sendEmail(response.message))
    .catch((error) => res.status(500).send(error.message));
});

app.listen(port, () => {
  console.log(`nodemailer is lin at:${port}`);
});
