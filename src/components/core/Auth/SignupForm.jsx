import React, { useState } from 'react';
import Tab from '../../../components/common/Tab'
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import { ACCOUNT_TYPE } from '../../../utils/constants';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSignupData } from '../../../slices/authSlice';
import { sendOtp } from '../../../services/operations/authAPI';
import toast from 'react-hot-toast';

function SignupForm() {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setformData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);
    const tabData = [
        { id: 1, tabName: "Student", type: ACCOUNT_TYPE.STUDENT },
        { id: 2, tabName: "Instructor", type: ACCOUNT_TYPE.INSTRUCTOR },
    ];
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Form input handler
    const onChangeHandler = (e) => {
        setformData(
            {
                ...formData,
                [e.target.name] : e.target.value
            }
        )
    }

    // Form Submit Handler
    const submitHandler = (e) => {
        e.preventDefault();

        // Fields Validation
        const form = e.currentTarget;
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Password Validation
        if(formData.password !== formData.confirmPassword) {
            toast.error("Passwords Do Not Match")
            return
        }

        const signupData = {
            ...formData,
            accountType
        }

        // Setting signup data to state
        dispatch(setSignupData(signupData));

        // Send OTP to user for verification
        dispatch(sendOtp(formData.email, navigate))
        .then((otpSent) => {
            // if OTP successfully sent-->>
            if (otpSent) {
                setformData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                });
                setAccountType(ACCOUNT_TYPE.STUDENT);
            }
        })
        .catch((error) => {
            console.error("Error sending OTP:", error);
        });
    }

    return (
        <form className='text-richblack-25 flex w-full flex-col gap-y-4'
            onSubmit={submitHandler}
        >

            {/* Switch Tab */}
            <Tab tabData={tabData} field={accountType} setField={setAccountType} />

            {/* First/Last Name */}
            <div className='flex gap-x-4'>
                {/* firstName */}
                <label htmlFor="firstName">
                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                        First Name <sup className="text-pink-200">*</sup>
                    </p>
                    <input 
                        required
                        type="text" 
                        name='firstName'
                        value={formData.firstName}
                        placeholder='Enter first name'
                        onChange={onChangeHandler}
                        className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] text-richblack-5 shadow-custom-inset"
                    />
                </label>

                {/* lastName */}
                <label htmlFor="lastName">
                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                        Last Name <sup className="text-pink-200">*</sup>
                    </p>
                    <input 
                        required
                        type="text" 
                        name='lastName'
                        value={formData.lastName}
                        placeholder='Enter last name'
                        onChange={onChangeHandler}
                        className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] text-richblack-5 shadow-custom-inset"
                    />
                </label>
            </div>

            {/* Email */}
            <label htmlFor="email" className='w-full'>
                <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                    Email <sup className="text-pink-200">*</sup>
                </p>
                <input 
                    required
                    type="email" 
                    name='email'
                    value={formData.email}
                    placeholder='Enter email address'
                    onChange={onChangeHandler}
                    className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] text-richblack-5 shadow-custom-inset"
                />
            </label>

            {/* Passwords */}
            <div className='flex gap-x-4'>

                {/* create password */}
                <label htmlFor="password" className="relative">
                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                        Create Password <sup className="text-pink-200">*</sup>
                    </p>
                    <input 
                        required
                        type={showPassword ? "text" : "password"} 
                        placeholder='Enter Password'
                        name='password'
                        value={formData.password}
                        onChange={onChangeHandler}
                        className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] 
                        pr-10 text-richblack-5 shadow-custom-inset"
                    />
                    <span
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-[38px] z-[10] cursor-pointer"
                    >
                        {showPassword ? (
                            <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
                        ) : (
                            <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                        )}
                    </span>
                </label>

                {/* confirm password */}
                <label htmlFor="confirmPassword" className="relative">
                    <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
                        Confirm Password <sup className="text-pink-200">*</sup>
                    </p>
                    <input 
                        required
                        type={showConfirmPassword ? "text" : "password"} 
                        placeholder='Enter Password'
                        name='confirmPassword'
                        value={formData.confirmPassword}
                        onChange={onChangeHandler}
                        className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] pr-10 text-richblack-5 shadow-custom-inset"
                    />
                    <span
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-3 top-[38px] z-[10] cursor-pointer"
                    >
                        {showConfirmPassword ? (
                            <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
                        ) : (
                            <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                        )}
                    </span>
                </label>
            </div>

            {/* Send OTP Button */}
            <button 
            className="mt-6 rounded-[8px] bg-yellow-50 py-[8px] px-[12px] 
            font-medium text-richblack-900"
            >
                Create Account
            </button>
            
        </form>
    )
}

export default SignupForm