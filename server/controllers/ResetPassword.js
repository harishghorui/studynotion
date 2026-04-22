import User from "../models/User.js";
import bcrypt from 'bcrypt'
import mailSender from "../utils/nodemailer.js";
import crypto from 'crypto'

// Generate Token for resetting passworrd
export const resetPasswordToken = async (req, res) => {
    try {
        // fetch
        const {email} = req.body;

        // validate
        if(!email) {
            return res.status(401).json({
                success:false,
                message:"Please enter valid input"
            })
        }

        const user = await User.findOne({email})
        if(user) {
            // generate token
            const token = crypto.randomBytes(20).toString("hex");

            // update user DB with token
            try {
                const updatedDetails = await User.findOneAndUpdate(
                    {email:email},
                    {
                        token:token,
                        resetPasswordExpires: Date.now() + 5 * 60 * 1000,
                    },
                    {new:true}
                )

                // create url for resetting password
                const url = `http://localhost:3000/update-password/${token}`

                // send mail to reset password 
                await mailSender(email, "Password reset Link", `Click the link to reset the password: ${url}`);

                res.status(200).json({
                    success:true,
                    message:"Reset Password Email Sent Successfully"
                })

            } catch (err) {
                return res.status(401).json({
                    success:false,
                    message:"Reset token generation failed",
                    error:err.message
                })
            }


        } else {

            return res.status(401).json({
                success:false,
                message:"User is not register"
            })
        }


    } catch (err) {

        res.status(500).json({
            success:false,
            message:"Something went wrong while generating password reset link, please try again later",
            error: err.message
        })
    }
    
}


// Reset Password
export const resetPassword = async (req, res) => {
    try {
        // fetch
        const {password, confirmPassword, token} = req.body;

        // validate
        if(!password || !confirmPassword || !token) {
            return res.status(401).json({
                success:false,
                message:"All fields are required"
            })
        }

        // match passwords
        if(password !== confirmPassword) {
            return res.status(401).json({
                success:false,
                message:"Password fields do not match"
            })
        }

        // token validation
        const user = await User.findOne({token:token})
        if(!user) {
            return res.status(401).json({
                success:false,
                message:"Invalid password reset token"
            })

        } else if (user.resetPasswordExpires < Date.now()) {

            return res.status(401).json({
                success:false,
                message:"Password reset token got expired"
            })
        }

        // hash new password
        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            // update DB
            await user.updateOne({password: hashedPassword});

            // send mail
            await mailSender(user.email, "Password reset", "Password reset Successfull")

            // return Response
            res.json({
                success: true,
                message: `Password Reset Successful`,
            });

        } catch (err) {

            return res.status(401).json({
                success:false,
                message:"Password hashing failed, try again later"
            })
        }

    } catch (err) {

        res.status(500).json({
            success:false,
            message:"Reset password failed, try again later"
        })
    }
}