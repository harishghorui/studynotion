// Redux Thunk- Middleware operations defined here
import { toast } from "react-hot-toast"
import { setLoading, setToken } from "../../slices/authSlice"
import { resetCart } from "../../slices/cartSlice"
import { setUser } from "../../slices/profileSlice"
import { apiConnector } from "../apiConnector"
import { endpoints } from "../apis"

const {
  SENDOTP_API,
  SIGNUP_API,
  LOGIN_API,
  RESETPASSTOKEN_API,
  RESETPASSWORD_API,
} = endpoints

export function login(email, password, navigate) {

  return async (dispatch) => {
    // dispatch(setLoading(true));
    const toastId = toast.loading("Loading...");

    try {
      // fetch login data
      const response = await apiConnector("POST", LOGIN_API, {email, password});

      // Fetch Error
      if(!response.data.success) {
        throw new Error(response.data.message);
      }

      // Successfull response-->>>
      toast.success("Login Successful");
      console.log("Login:", response)
      // Save Token
      dispatch(setToken(response.data.token));
      localStorage.setItem("token", JSON.stringify(response.data.token));

      // Save User
      const userImage = response.data?.user?.image
        ? response.data.user.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.user.firstName} ${response.data.user.lastName}`
      dispatch(setUser({ ...response.data.user, image: userImage }));
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Navigate to profile
      navigate('/dashboard/my-profile');

    }
    catch (error) {
      console.log("Error:", error.response.data.message);
      toast.error(error.response.data.message);
    }

    // dispatch(setLoading(false));
    toast.dismiss(toastId);
  }
}

export function sendOtp(email, navigate) {
  
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    // dispatch(setLoading(true))

    try {
      const response = await apiConnector("POST", SENDOTP_API, {email});

      if(!response.data.success) {
        throw new Error(response.data.message);
      }

      toast.success("OTP Sent Successfully");
      navigate("/verify-email");
      return true; // Indicate success
    } 

    catch (error) {
      console.log("SENDOTP API ERROR............", error);
      toast.error(error.response.data.message);
      return false; // Indicate failure
    } 

    finally {
      // dispatch(setLoading(false));
      toast.dismiss(toastId);
    }
    
  }
}

export function signUp(
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  accountType,
  otp, 
  navigate
) {
  
  return async (dispatch) => {
    dispatch(setLoading(true));
    const toastId = toast.loading("Loading...")

    try {
      // backend request
      const response = await apiConnector("POST", SIGNUP_API, {
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        accountType,
        otp, 
        navigate
      });

      // error
      if(!response.data.success) {
        throw new Error(response.data.message);
      }

      // successful request
      console.log("SIGNUP SUCCESSFULL.......", response);
      toast.success("Signup Successful");
      navigate('/login');

    }
    catch (error) {
      if(error.status === 400) {
        console.log("SIGNUP API ERROR............", error);
        toast.error(error.response.data.message);
      }
      else {
        console.log("SIGNUP API ERROR............", error);
        toast.error("Signup Failed");
        navigate('/signup');
      }
    }

    dispatch(setLoading(false));
    toast.dismiss(toastId);
  }
}

export function getPasswordResetToken(email, setEmailSent) {

  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const response = await apiConnector("POST", RESETPASSTOKEN_API, {
        email,
      })

      // Error case
      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      // Success sending mail
      toast.success("Reset Email Sent");
      setEmailSent(true);

    } catch (error) {
      console.log("RESETPASSTOKEN ERROR............", error);
      toast.error(error.response.data.message);
    }

    toast.dismiss(toastId)
    dispatch(setLoading(false))
  }
}

export function resetPassword(password, confirmPassword, token, navigate) {

  return async (dispatch) => {

    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))

    try {
      const response = await apiConnector("POST", RESETPASSWORD_API, {
        password,
        confirmPassword,
        token,
      })

      // response error
      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      // Success
      toast.success("Password Reset Successfull")
      navigate("/login")

    } 
    catch (error) {
      console.log("RESETPASSWORD ERROR............", error)
      toast.error(error.response.data.message)
    }

    toast.dismiss(toastId)
    dispatch(setLoading(false))
  }
}

export function logout(navigate) {
  return (dispatch) => {
    dispatch(setToken(null))
    dispatch(setUser(null))
    dispatch(resetCart())
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    toast.success("Logged Out")
    navigate("/")
  }
}