import axios from "axios";
import Store from "../redux/store";
import { LOG_COLORS } from "../utils/colors";

const BASE_URL = 'http://15.206.16.230:8084/api/v1/landlord';
export const Endpoint = axios.create({
    baseURL: BASE_URL,
    timeout:  1000,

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
    // Do something with request error
    return Promise.reject(error);
  },
);

Endpoint.interceptors.response.use(function (response) {
    console.log('Request Url------>', LOG_COLORS.green, response?.request?._url);
    console.log('Request Url ataa------>', LOG_COLORS.dark, response?.data)
    return response;

}, function (error) {
    console.log('Error===api url==', LOG_COLORS.red, JSON.stringify(error?.request?._url),error);
    return Promise.reject(error);
});

export const catchHandling = (params) => {
    // console.log("params", params)
    if (axios.isAxiosError(params)) {
        // showToastMessage(params.response?.data?.message, 'error');
        return {
            status: params.response?.data?.success,
            message: params.response?.data?.message,
            response: params.response
        }
    }
    else {
        // showToastMessage(params.toString(), 'error');
        return {
            status: false,
            message: params
        }
    }

}


