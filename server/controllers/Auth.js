import User from '../models/User.js';
import otpGenerator from 'otp-generator';
import OTP from '../models/OTP.js';
import bcrypt from 'bcrypt';
import Profile from '../models/Profile.js'
import jwt from 'jsonwebtoken'
import mailSender from '../utils/nodemailer.js';
import { passwordUpdated } from '../mail/templates/passwordUpdate.js';

// Generate OTP and sends mail for signup process
export const sendOTP = async (req, res) => {
    try {
        // fetch req body
        const {email} = req.body;

        // check user if already exist while signup
        const existingUser = await User.findOne({email});

        if(existingUser) {
            return res.status(401).json({
                success:false,
                message:"User already exists"
            })
        }

        // generate OTP
        let otp = otpGenerator.generate(
            6,
            {
                upperCaseAlphabets:false,
                lowerCaseAlphabets:false,
                specialChars:false
            }
        );

        // verify if same otp exists in DB
        const result = await OTP.findOne({otp: otp});

        // creates a OTP until finds a unique one
        while(result) {
            otp = otpGenerator(
                6,
                {
                    upperCaseAlphabets:false,
                    lowerCaseAlphabets:false,
                    specialChars:false
                }
            );
            result = await OTP.findOne({otp: otp});
        }

        // create entry in DB
        const otpPayload = {email, otp};

        const otpBody = await OTP.create(otpPayload); // pre middleware in OTP model sends OTP mail
        // console.log("otpPayload: ", otpBody);

        res.status(200).json({
            success:true,
            message:"OTP sent succesfully"
        })


    } catch (err) {
        res.status(500).json({
            success:false,
            error: `Invalid request data: ${err.message}`
        })
    }
}

// Signup
export const signup = async (req, res) => {
    try {
        // fetch
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accountType,
            otp
        } = req.body;

        // validation
        if(!firstName || !lastName || !email || !password || !confirmPassword || !accountType || !otp) {
            return res.status(403).json({
                success:false,
                message:"All fields are required"
            })

        } else if(password !== confirmPassword) {
            return res.status(400).json({
                success:false,
                message:"Password fields does not match"
            })
        }

        // check existing user
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({
                success:false,
                message:"User already exist"
            })
        }

        // find most recent db OTP
        const recentOTP = await OTP.find({email}).sort({createdAt:-1}).limit(1);

        // validate OTP
        if(recentOTP.length === 0) {
            return res.status(400).json({
                success:false,
                message:"Invalid OTP, please try again"
            })

        } else if(recentOTP[0].otp !== otp) {
            return res.status(400).json({
                success:false,
                message:"Invalid OTP entered"
            })
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // create entry in DB
        const profileDetails = await Profile.create({
            gender:null,
            dateOfBirth:null,
            about:null,
            contactNumber:null
        })

        const user = await User.create(
            {
                firstName,
                lastName,
                email,
                password:hashedPassword,
                accountType,
                additionalDetails:profileDetails._id,
                image:`https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`
            }
        )

        return res.status(200).json({
            success:true,
            message:"User Signup Successfull",
            user
        })

    } catch (err) {
        res.status(500).json({
            success:false,
            message:"Something went wrong while Signup, try again later",
            error:err.message
        })
    }
}

// Login
export const login = async (req, res) => {
    try {
        // fetch
        const {email, password} = req.body;

        // validate fields
        if(!email || !password) {
            return res.status(403).json({
                success:false,
                message:"Invalid Input"
            })
        }

        // check user exists
        const user = await User.findOne({email}).populate("additionalDetails");
        
        if(!user) {
            return res.status(401).json({
                success:false,
                message:"User not registered, please signup first"
            })
        }

        // Generate JWT token and Compare Password
        if(await bcrypt.compare(password, user.password)) {

            const payload = {
                email:user.email,
                id:user._id,
                accountType:user.accountType
            }
    
            const token = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                {
                    expiresIn: "2h"
                }
            )

            // Save token to user document in database
			user.token = token;
			user.password = undefined;

            // send cookie as response
            const options = {
                expires: new Date( Date.now() + 3 * 24 * 60 * 60 * 1000 ),
                httpOnly:true
            }

            res.cookie("token", token, options).status(200).json({
                success:true,
                token,
                user,
                message:"User Successfully Logged in"
            })
            
        } else {
            return res.status(401).json({
                success:false,
                message:"Incorrect Password"
            })
        }
        

    } catch (err) {
        res.status(500).json({
            success:false,
            message:"Login Failed, try again later",
            error:err.message
        })
    }
}

// Change Password
export const changePassword = async (req, res) => {
	try {
		// Get user data from req.user
		const userDetails = await User.findById(req.user.id);

		// Get old password, new password, and confirm new password from req.body
		const { oldPassword, newPassword } = req.body;

		// Validate old password
		const isPasswordMatch = await bcrypt.compare(
			oldPassword,
			userDetails.password
		);
		if (!isPasswordMatch) {
			// If old password does not match, return a 401 (Unauthorized) error
			return res
				.status(401)
				.json({ success: false, message: "The password is incorrect" });
		}

		// Update password
		const encryptedPassword = await bcrypt.hash(newPassword, 10);
		const updatedUserDetails = await User.findByIdAndUpdate(
			req.user.id,
			{ password: encryptedPassword },
			{ new: true }
		);

		// Send notification email
		try {
			const emailResponse = await mailSender(
				updatedUserDetails.email,
                "StudyNotion || Password Updated Successfully",
				passwordUpdated(
					updatedUserDetails.email,
					`Password updated successfully for ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`
				)
			);
			console.log("Email sent successfully:", emailResponse.response);
		} catch (error) {
			// If there's an error sending the email, log the error and return a 500 (Internal Server Error) error
			console.error("Error occurred while sending email:", error);
			return res.status(500).json({
				success: false,
				message: "Error occurred while sending email",
				error: error.message,
			});
		}

		// Return success response
		return res.status(200).json({
            success: true, 
            message: "Password updated successfully"
        });

	} catch (error) {
		// If there's an error updating the password, log the error and return a 500 (Internal Server Error) error
		console.error("Error occurred while updating password:", error);
		return res.status(500).json({
			success: false,
			message: "Error occurred while updating password",
			error: error.message,
		});
	}
};
