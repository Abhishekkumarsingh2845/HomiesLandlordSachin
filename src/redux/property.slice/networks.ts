import AsyncStorage from "@react-native-async-storage/async-storage";

import { Endpoint} from "../../Config/Config";
import { PropertyData} from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";
import { catchHandling } from "../../Config/Errorhandling";

// User Login
export const userLogin = async (body: PropertyData): Promise<ServiceResponse<userLoginResponseType>> => {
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
