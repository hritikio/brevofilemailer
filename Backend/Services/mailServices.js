const axios = require("axios");

async function SendEmail(toEmail, files) {
  try {
    const attachments = files.map((file) => ({
      name: file.originalname,
      content: file.buffer.toString("base64"),
    }));

    const response = await axios.post(
      "https://api.brevo.com/v3/smtp/email",
      {
        sender: {
          name: "FileMailer",
          email: process.env.BREVO_EMAIL,
        },
        to: [
          {
            email: toEmail,
          },
        ],
        subject: "File From FileMailer",
        textContent: "Here is your file you uploaded",
        attachment: attachments,
      },
      {
        headers: {
          accept: "application/json",
          "api-key": process.env.BREVO_API_KEY,
          "content-type": "application/json",
        },
      },
    );

    console.log("Email sent to:", toEmail);
    return response.data;
  } catch (err) {
    console.error("Email sending failed:", err.response?.data || err.message);
    throw err;
  }
}
module.exports = SendEmail;
