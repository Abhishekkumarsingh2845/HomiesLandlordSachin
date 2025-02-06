import axios, { AxiosError } from "axios";
import { showToast, TOAST_TYPE } from "../utils/Toast";

export const catchHandling = <T>(error: any): any => {
    if (axios.isAxiosError(error)) {
        // console.error("Axios error:", error.request);
        const axiosError = error as AxiosError;
        if (axiosError.response) {
            const responseData = axiosError.response.data as any;
            const data = responseData.data !== null ? responseData.data : undefined;
            console.error("responseData.message----->",responseData.message);
            showToast(TOAST_TYPE.Error,responseData.message || "Something went wrong");
            return {
                success: false,
                message: responseData.message || "Something went wrong",
                data: data
            };
        } else {
            showToast(TOAST_TYPE.Error,"Network Error. Please check your connection.");
            return {
                success: false,
                message: "Network Error",
                data: null
            };
        }
    } else {
        // Non-Axios errors, handle as needed
        console.error("Non-Axios error:", error);
        let errorMessage =  error.message || "An unexpected error occurred"
        showToast(TOAST_TYPE.Error,errorMessage);
        return {
            success: false,
            message:errorMessage,
            data: null
        };
    }
};