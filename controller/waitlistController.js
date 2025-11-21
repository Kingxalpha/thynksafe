require("dotenv").config();
const Waitlist = require("../model/waitlist");
const sgMail = require("@sendgrid/mail");

// Set API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

console.log("SendGrid API Key:", process.env.SENDGRID_API_KEY ? "Loaded" : "Not Loaded");

const joinWaitlist = async (req, res) => {
    try {
        const { firstName, lastName, email } = req.body;

        if (!email || !firstName || !lastName) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if email already exists
        const exists = await Waitlist.findOne({ email });
        if (exists) {
            return res.status(200).json({
                message: "You are already on the waitlist!",
            });
        }

        // Save user to DB
        const user = await Waitlist.create({ firstName, lastName, email });

        // Send confirmation email
        const msg = {
            to: email,
            from: process.env.SENDGRID_FROM,
            subject: "You're on the Waitlist 🎉",
            html: `
        <h2>Hi ${firstName},</h2>
        <p>Thanks for joining the <strong>ThynkSafe</strong> waitlist!</p>
        <p>You will be notified as soon as we launch.</p>
        <br/>
        <p>Warm regards,<br/>ThynkSafe Team</p>
      `,
        };

        // SendGrid email
        try {
            await sgMail.send(msg);
        } catch (emailErr) {
            console.log("Email Send Error:", emailErr);
            // Do NOT fail the request because of email error
        }

        return res.status(201).json({
            message: "Successfully added to waitlist. Confirmation email sent!",
            user,
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};

module.exports = { joinWaitlist };




// const Waitlist = require("../model/waitlist");
// const  nodemailer = require("nodemailer");

// const joinWaitlist = async (req, res) => {
//     try {
//         const { firstName, lastName, email } = req.body;

//         if (!email || !firstName || !lastName) {
//             return res.status(400).json({ message: "All fields are required" });
//         }

//         // Check if email already exists
//         const exists = await Waitlist.findOne({ email });
//         if (exists) {
//             return res.status(200).json({
//                 message: "You are already on the waitlist!",
//             });
//         }

//         // Save to DB
//         const user = await Waitlist.create({ firstName, lastName, email });

//         // Email transport
//         const transporter = nodemailer.createTransport({
//             host: process.env.EMAIL_HOST,
//             port: process.env.EMAIL_PORT,
//             secure: false,
//             auth: {
//                 user: process.env.EMAIL_USER,
//                 pass: process.env.EMAIL_PASS,
//             },
//         });

//         // Email message
//         await transporter.sendMail({
//             from: `"ThynkSafe Team" <${process.env.EMAIL_USER}>`,
//             to: email,
//             subject: "You're on the Waitlist 🎉",
//             html: `
//         <h2>Hi ${firstName},</h2>
//         <p>Thanks for joining the <strong>ThynkSafe</strong> waitlist!</p>
//         <p>You will be notified as soon as we launch.</p>
//         <br/>
//         <p>Warm regards,<br/>ThynkSafe Team</p>
//       `,
//         });

//         return res.status(201).json({
//             message: "Successfully added to waitlist. Confirmation email sent!",
//             user,
//         });
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ message: "Server Error", error: err.message });
//     }
// };

// module.exports = { joinWaitlist };