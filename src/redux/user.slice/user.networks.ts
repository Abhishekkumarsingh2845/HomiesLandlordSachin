import AsyncStorage from "@react-native-async-storage/async-storage";

import { Endpoint } from "../../Config/Config";
import { UserCreate, UserLoginParamsType, userLoginResponseType, userOTPValidate, userOTPValidation, UserVerifyOtp } from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";
import { catchHandling } from "../../Config/Errorhandling";

// User Login
export const userLogin = async (body: UserLoginParamsType): Promise<ServiceResponse<userLoginResponseType>> => {
    console.log("inside userLogin", JSON.stringify(body));

    try {

        const response = await Endpoint.post(`/loginLandLord`, body);
        console.log(JSON.stringify(response?.data?.data), 'response in userLogin');
        return {
            status: response.data.success,
            message: response.data.message,
            response: response.data.data
        }
    }
    catch (error) {
        console.log(error, 'error');
        return catchHandling(error);
    }
}
export const userValidateOTP = async (body: UserVerifyOtp): Promise<ServiceResponse<UserVerifyOtp>> => {
    // console.log("BODY INSIDE userValidateEmailOTP", body)
    try {

        const response = await Endpoint.post(`/sendOtplandLord`, body);
        console.log("respomse>>>", JSON.stringify(response));

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        }
    }
    catch (error) {
        console.log(JSON.stringify(error), 'error in email verify...');
        return catchHandling(error);
    }
}
export const userCreate = async (body: UserCreate): Promise<ServiceResponse<userLoginResponseType>> => {
    console.log("BODY INSIDE userValidateEmailOTP", body)
    try {

        const response = await Endpoint.put(`/updateLandLordProfile`, body);
        // console.log("respomse>>>",JSON.stringify(response));

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        }
    }
    catch (error) {
        console.log(JSON.stringify(error), 'error in Create verify...');
        return catchHandling(error);
    }
}

//add sublanlord 
export const addSubLanlord = async (body: UserCreate): Promise<ServiceResponse<userLoginResponseType>> => {
    // console.log("BODY INSIDE addSubLanlord", body)
    try {

        const response = await Endpoint.post(`/createSubLandLord`, body);
        // console.log("respomse in addSubLanlord>>>",JSON.stringify(response));

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        }
    }
    catch (error) {
        console.log(JSON.stringify(error), 'error in addSubLanlord...');
        return catchHandling(error);
    }
}
export const OTPValidate = async (body: userOTPValidation): Promise<ServiceResponse<userLoginResponseType>> => {
    console.log("inside verifyOtplandLord", JSON.stringify(body));

    try {

        const response = await Endpoint.post(`/verifyOtplandLord`, body);
        console.log(JSON.stringify(response?.data?.data), 'response in verifyOtplandLord');
        return {
            status: response.data.success,
            message: response.data.message,
            response: response.data.data
        }
    }
    catch (error) {
        console.log(error, 'error');
        return catchHandling(error);
    }
}