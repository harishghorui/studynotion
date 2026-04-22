import express from 'express'
import { changePassword, login, sendOTP, signup } from '../controllers/Auth.js';
import { auth } from '../middlewares/Auth.js';
import { resetPassword, resetPasswordToken } from '../controllers/ResetPassword.js';
const router = express.Router();

// ========================================================================================================
//                                      Authentication routes
// ========================================================================================================

// Route for user login
router.post("/login", login)

// Route for user signup
router.post("/signup", signup)

// Route for sending OTP to the user's email
router.post("/sendotp", sendOTP)

// Route for Changing the password
router.post("/changepassword", auth, changePassword)

// ========================================================================================================
//                                      Reset Password
// ========================================================================================================

// Route for generating a reset password token
router.post("/reset-password-token", resetPasswordToken)

// Route for resetting user's password after verification
router.post("/reset-password", resetPassword)

export default router;