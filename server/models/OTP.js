import mongoose from "mongoose";
import mailSender from "../utils/nodemailer.js";
import { otpTemplate } from "../mail/templates/emailVerificationTemplate.js";

const OTPSchema = new mongoose.Schema(
    {
        email: {
            type:String,
            required:true,
            trim:true
        },
        otp: {
            type:String,
            required:true,
        },
        createdAt: {
            type:Date,
            default:Date.now,
            expires: 5*60
        },
    }
)

// function to send email
async function sendVerificationEmail(email, otp) {
    
    try {
        const mailResponse = await mailSender(
            email,
            "Verification Email by StudyNotion",
            otpTemplate(otp)
        );
        console.log("Email sent Successfully:", mailResponse.response);

    } catch (err) {
        console.log("Error while sending verification email:", err.message);
    }
}

OTPSchema.pre("save", async function (next) {
    await sendVerificationEmail(this.email, this.otp);
    next();
})

export default mongoose.model("OTP", OTPSchema);