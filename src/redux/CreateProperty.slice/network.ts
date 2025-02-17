import { catchHandling, Endpoint } from "../../Config/Config";
import { userLoginResponseType } from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";

export const createLandlordProperty = async (body: any): Promise<ServiceResponse<userLoginResponseType>> => {
    console.log("body>>", JSON.stringify(body));

    try {
        const response = await Endpoint.post('/createProperty',body);
        console.log('inside createLandlordProperty', JSON.stringify(response));

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in Create verify...');
        return catchHandling(error);
    }
};

//get property list
export const getLandlordProperty = async (body?: string): Promise<ServiceResponse<userLoginResponseType>> => {
    console.log('searchsearch',body);
    
    try {
        // Construct the URL with search query parameter if provided
        let url = '/getPropertyList';
        if (body) {
            url = `${url}?search=${encodeURIComponent(body?.search)}`;
        }

        const response = await Endpoint.get(url);

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in getPropertyList');
        return catchHandling(error);
    }
};

//delete property list
export const deleteLandlordProperty = async (body: any): Promise<ServiceResponse<userLoginResponseType>> => {
    console.log("body inside deleteLandlordProperty",body);
    
    try {
        const response = await Endpoint.delete(`/deleteProperty?propertyId=${body?.propertyId}`);
        console.log('inside deleteLandlordProperty', JSON.stringify(response));

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in deleteLandlordProperty');
        return catchHandling(error);
    }
};
