import { catchHandling, Endpoint } from "../../Config/Config";
import { userLoginResponseType } from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";

export const getChatHistoryOfGrp = async (body: string): Promise<ServiceResponse<userLoginResponseType>> => {
console.log("inside getchatgrp",body);

    try {
        const response = await Endpoint.get(`/getHistory?roomId=${body?.roomId}&userId=${body?.userId}`);
        console.log('inside getChatHistory', JSON.stringify(response));

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in getChatHistory.');
        return catchHandling(error);
    }
};

export const getlandLordGrp = async (): Promise<ServiceResponse<userLoginResponseType>> => {

    try {
        const response = await Endpoint.get(`/getLandLordPropGroups`);
        console.log('inside getlandLordGrp', response);

        return {
            status: response.status,
            message: response.data.message,
            response: response?.data
        };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in getlandLordGrp.');
        return catchHandling(error);
    }
};