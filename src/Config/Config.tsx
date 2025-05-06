import axios from "axios";
import Store from "../redux/store";
import { LOG_COLORS } from "../utils/colors";

// const BASE_URL = 'http://13.201.93.144:8084/api/v1/landlord';
const BASE_URL = 'https://homies4u.in:8084/api/v1/user';
export const SOCKET_URL ='http://13.201.93.144:8084';

export const Endpoint = axios.create({
    baseURL: BASE_URL,
    timeout:  1000,
})
export const upload = axios.create({
  baseURL: BASE_URL,
  timeout:  1000
})


Endpoint.interceptors.request.use(
  function (config) {
    const authToken = Store.getState();
    if (authToken?.user?.token) {
      config.headers.Authorization = authToken?.user?.token;
    }
    console.log("Payload in api ----->",LOG_COLORS.blue,config?.data);
    
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);

Endpoint.interceptors.response.use(function (response) {
    console.log('Request Url------>', LOG_COLORS.green, response?.request?._url);
    console.log('Request Url ataa------>', LOG_COLORS.dark, response?.data)
    return response;

}, function (error) {

  handleApiError(error); 

    console.log('Error===api url==', LOG_COLORS.red, JSON.stringify(error?.request?._url),error);
    return Promise.reject(error);
});

export const catchHandling = (params) => {
    if (axios.isAxiosError(params)) {
        return {
            status: params.response?.data?.success,
            message: params.response?.data?.message,
            response: params.response
        }
    }
    else {
        return {
            status: false,
            message: params
        }
    }

}

export const handleApiError = (error) => {
  console.log("Error in API Call ---->", LOG_COLORS.red, JSON.stringify(error?.request?._url), error);

  if (axios.isAxiosError(error)) {
    const status = error?.response?.status;
    const message = error?.response?.data?.message ?? "An error occurred";

    if (error.code === "ECONNABORTED") {
      return new Error("Request Timeout !!");
    }

    switch (status) {
      case 401:
        handleSessionExpiration();
        return new Error(message || "Unauthorized access");

      case 406:
        const { authSlice } = Store.getState();
        if (authSlice?.token) {
          handleSessionExpiration();
        }
        return new Error("Your account has been blocked");

      case 408:
        handleSessionExpiration();
        return new Error("Your session has expired from this device");

      default:
        return new Error(message);
    }
  }

  return new Error(error.toString());
};


const handleSessionExpiration = () => {
  console.log("Session expired. Logging out...");
};

