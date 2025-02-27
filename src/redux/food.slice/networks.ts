import AsyncStorage from '@react-native-async-storage/async-storage';
import { Endpoint } from '../../Config/Config'; // Assuming Endpoint is an Axios instance
import { foodData } from '../../Interfaces/interface'; // Assuming PropertyData is a TypeScript interface
import { ServiceResponse } from '../../utils/utli'; // Assuming ServiceResponse is a type
import { catchHandling } from '../../Config/Errorhandling'; // Assuming catchHandling is a function for error handling

// Define the response type for user login
interface getPropertyFoods {
  _id: string;
  propertyId: string;
  week: string;
  title: string;
  startTime: string;
  endTime: string;
  foodItems: string[];
  createdAt: string;
  updatedAt: string;
}






export const getPropertyFood = async (body: foodData): Promise<ServiceResponse<getPropertyFoods>> => {
  try {
    const response = await Endpoint.get('/getPropertyFood', {
        params: {
          propertyId: body.propertyId,
          week: body.week,
        },
      });
      

    return {
      status: response.data.success, // Assuming `success` is a boolean indicating success
      message: response.data.message, // Assuming `message` is a string that gives info about the API request
      response: response.data.data, // The actual data from the response
    };
  } catch (error) {
    console.log(error, 'error');
    return catchHandling(error);
  }
};


export const updatePropertyFood = async (body: {
  propertyId: string;
  week: string;
  title: string;
  startTime: string;
  endTime: string;
  foodItems: string[];
}): Promise<ServiceResponse<any>> => {
  try {
    const response = await Endpoint.post('/updatePropertyFood', body);

    return {
      status: response.data.success, // Assuming `success` is a boolean indicating success
      message: response.data.message, // API response message
      response: response.data.data, // The actual data from the response
    };
  } catch (error) {
    console.log(error, 'error');
    return catchHandling(error);
  }
};
