import toast from "react-hot-toast"
import { apiConnector } from "../apiConnector"
import { catalogData } from "../apis"

export const getCatalogPageData = async (categoryId) => {
    
    let result = []
    const toastId = toast.loading();
    try {
        const response = await apiConnector("POST", catalogData.CATALOGPAGEDATA_API, {categoryId});

        if(!response?.data?.success) {
            throw new Error("Could not fetch Category page data")
        }

        result = response?.data;
    }
    catch (error) {
        console.log("CATALOG PAGE DATA API ERROR...", error);
        toast.error(error.message);
        result = error.response?.data;
    }
    toast.dismiss(toastId);
    return result;
}