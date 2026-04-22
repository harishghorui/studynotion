import { contactusEndpoint } from "./apis";
import { apiConnector } from './apiConnector'
import toast from "react-hot-toast";

const { CONTACT_US_API } = contactusEndpoint;

export const ContactUsApi = async (data, setLoading) => {

    // console.log("Form Data - ", data)
    const toastId = toast.loading("Loading...");
    setLoading(true)

    try {
        const res = await apiConnector(
            "POST",
            CONTACT_US_API,
            data
        )
        // console.log("Email Res - ", res)
    }
    catch (error) {
        console.log("ERROR MESSAGE - ", error.message)
        
    }

    setLoading(false)
    toast.dismiss(toastId);
}