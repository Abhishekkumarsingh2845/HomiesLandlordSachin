import axios from "axios";

const BASE_URL = 'http://15.206.16.230:8084/api/v1/landlord';
export const Endpoint = axios.create({
    baseURL: BASE_URL
})


Endpoint.interceptors.response.use(function (response) {


    return response;

}, function (error) {
   

    console.log("interceptor----error====", error);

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


