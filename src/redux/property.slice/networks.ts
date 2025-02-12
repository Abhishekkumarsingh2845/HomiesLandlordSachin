import AsyncStorage from "@react-native-async-storage/async-storage";

import { Endpoint} from "../../Config/Config";
import { addUserAndAssignProperty, PropertyData} from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";
import { catchHandling } from "../../Config/Errorhandling";

// User Login
export const createProperty = async (body: PropertyData): Promise<ServiceResponse<userLoginResponseType>> => {
 try {

        const response = await Endpoint.post(`/createProperty`,body);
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
export const getPropertyList = async (): Promise<ServiceResponse<userLoginResponseType>> => {

  try {
      const response = await Endpoint.get(`/getPropertyList`);
      console.log("BODY INSIDE getPropertyList", JSON.stringify(response));

      return {
          status: response.status,
          message: response.data.message,
          response: response?.data?.data[0].data,
        };
  } catch (error) {
      console.log(JSON.stringify(error), 'error in Create verify...');
      return catchHandling(error);
  }
};

export const assignPropertys = async (body: addUserAndAssignProperty): Promise<ServiceResponse<userLoginResponseType>> => {
    try {
   
           const response = await Endpoint.post(`/addUserAndAssignProperty`,body);
           return {
               status: response.data.success,
               message: response.data.message,
               response: response.data.data
           };
       }
       catch (error) {
           console.log(error, 'error');
           return catchHandling(error);
       
    }
}


export const propertyLeaveRequest = async ( leaveRequest: string): Promise<ServiceResponse<userLoginResponseType>> => {

    try {

        const url = `/MyPropertyLeaveRequest?leaveRequest=${leaveRequest}`;

        const response = await Endpoint.get(url); 
        console.log("BODY INSIDE getPropertyList", JSON.stringify(response));
  
        return {
            status: response.status,
            message: response.data.message,
            response: response?.data?.data[0].data,
          };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in Create verify...');
        return catchHandling(error);
    }
  };


  export const viewOneLeaveRequest = async ( leaveId: string): Promise<ServiceResponse<userLoginResponseType>> => {

    try {

        const url = `/viewOneLeaveRequest?leaveId=${leaveId}`;

        const response = await Endpoint.get(url); 
        console.log("BODY INSIDE getPropertyList", JSON.stringify(response));
  
        return {
            status: response.status,
            message: response.data.message,
            response: response.data.data
        };
    } catch (error) {
        console.log(JSON.stringify(error), 'error in Create verify...');
        return catchHandling(error);
    }
  };





 
  

  