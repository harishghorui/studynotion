import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { GiBackwardTime } from "react-icons/gi";
import { GoArrowLeft } from "react-icons/go";
import { useDispatch, useSelector } from 'react-redux';
import { signUp } from '../services/operations/authAPI';
import { sendOtp } from '../services/operations/authAPI';
import OtpInput from 'react-otp-input';
import toast from 'react-hot-toast';

function VerifyEmail() {

    // constants
    const { loading } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [otp, setOtp] = useState("");
    const signupData = useSelector((state) => state.auth.signupData);
    const {
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        accountType
    } = signupData;

    useEffect( () => {
        if(!signupData) {
            toast.error("Signup Data Not Found")
            navigate("/signup");
        }
    }, []);
    
    const onSubmitHandler = (e) => {
        e.preventDefault();

        // Fields Validation
        const form = e.currentTarget;
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        dispatch(signUp(
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accountType,
            otp, 
            navigate)
        );
    }

    function resendOtp() {
        dispatch(sendOtp(email, navigate));
    }

    return (
        <div className="min-h-[calc(100vh-3.5rem)] grid place-items-center">

            {
                loading ? (
                    <div>Loading...</div>
                ) :
                (
                    <div 
                    className="max-w-[500px] p-4 sm:p-6 md:p-8 w-full mx-auto bg-richblack-900 rounded-md"
                    >
                        {/* Description */}
                        <p className="text-richblack-5 font-semibold text-[1.5rem] sm:text-[1.875rem] sm:leading-[2.375rem] leading-[2rem]">
                            Verify email
                        </p>

                        <p className="text-[1rem] sm:text-[1.125rem] leading-[1.5rem] sm:leading-[1.625rem] my-4 text-richblack-100">
                            A verification code has been sent to you. Enter the code below
                        </p>

                        {/* OTP */}
                        <form onSubmit={onSubmitHandler}>
                            <OtpInput
                                value={otp}
                                onChange={setOtp}
                                numInputs={6}
                                renderSeparator={<span>-</span>}
                                renderInput={(props) => 
                                    <input
                                        {...props}
                                        placeholder="-"
                                        style={{
                                            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                                        }}
                                        className="w-[40px] sm:w-[60px] border-0 bg-richblack-800 
                                        rounded-[0.5rem] text-richblack-5 aspect-square text-center 
                                        focus:border-0 focus:outline-2 focus:outline-yellow-50"
                                    />
                                }
                                containerStyle={{
                                    justifyContent: "space-between",
                                    gap: "6px",
                                }}
                            />

                            {/* Submit Button */}
                            <button 
                                className="w-full bg-yellow-50 py-[10px] sm:py-[12px] px-[12px] 
                                rounded-[8px] mt-6 font-medium text-richblack-900"
                            >
                                Verify Email
                            </button>
                        </form>

                        {/* Resend/BackToLogin buttons */}
                        <div className="mt-6 flex items-center justify-between gap-4">
                            <Link to={'/signup'} className='flex gap-2 items-center text-richblack-5'>
                                <p className="text-richblack-5 flex items-center gap-x-2">
                                    <GoArrowLeft />
                                    Back to login
                                </p>
                            </Link>

                            <button onClick={resendOtp} 
                                className="flex items-center text-blue-100 gap-x-2"
                            >
                                <GiBackwardTime />
                                Resend it
                            </button>
                        </div>
                    </div>

                )
            }

                    
        </div>
    )
}

export default VerifyEmail