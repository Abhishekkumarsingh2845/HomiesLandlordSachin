import AsyncStorage from "@react-native-async-storage/async-storage";
import { catchHandling, Endpoint } from "../../Config/Config";
import { ContactDetailProps, getStaticContentResponse, userLoginResponseType, } from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";


export const getProfileCall = async (): Promise<ServiceResponse<userLoginResponseType>> => {
    try {
      const response = await Endpoint.get(`/landLordProfile`);
      console.log('response in getProfileCall',JSON.stringify(response));
      
      return {
        status: response.data.success,
        message: response.data.message,
        response: response?.data?.data,
      };
    }
    catch (error) {
        console.log(error, 'error in getProfileCall');
        return catchHandling(error);
    }
}
