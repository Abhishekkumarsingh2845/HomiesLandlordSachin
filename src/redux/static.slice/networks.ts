import AsyncStorage from "@react-native-async-storage/async-storage";
import { catchHandling, Endpoint } from "../../Config/Config";
import { getStaticContentResponse,  } from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";
import { RootState } from "../store";
import { useSelector } from "react-redux";

export const staticContent = async (): Promise<ServiceResponse<getStaticContentResponse>> => {
    try {

        const response = await Endpoint.get(`/landLordAboutUsContent`);
        return {
            status: response.data.success,
            message: response.data.message,
            response: response.data
        }
    }
    catch (error) {
        console.log(error, 'error in static content response');
        return catchHandling(error);
    }
}
export const contact = async (): Promise<ServiceResponse<getStaticContentResponse>> => {
  try {

      const response = await Endpoint.get(`/landLordContactUsContent`);
      return {
          status: response.data.success,
          message: response.data.message,
          response: response.data
      }
  }
  catch (error) {
      console.log(error, 'error in static content response');
      return catchHandling(error);
  }
}
