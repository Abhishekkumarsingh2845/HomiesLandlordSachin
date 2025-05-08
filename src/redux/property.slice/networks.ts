import AsyncStorage from '@react-native-async-storage/async-storage';

import {Endpoint} from '../../Config/Config';
import {
  addUserAndAssignProperty,
  PropertyData,
  UserVerifyOtp,
} from '../../Interfaces/interface';
import {ServiceResponse} from '../../utils/utli';
import {catchHandling} from '../../Config/Errorhandling';

// User Login
export const createProperty = async (
  body: PropertyData,
): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const response = await Endpoint.post(`/createProperty`, body);
    return {
      status: response.data.success,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log(error, 'error');
    return catchHandling(error);
  }
};
export const getPropertyList = async (search?: string): Promise<
  ServiceResponse<PropertyListResponseType>
> => {
  try {
    const url = search 
      ? `/getPropertyList?search=${encodeURIComponent(search)}` 
      : `/getPropertyList`;

    const response = await Endpoint.get(url);
    // console.log('BODY INSIDE getPropertyList', JSON.stringify(response));

    return {
      status: response.status,
      message: response.data?.message || "Success",
      response: response?.data?.data?.[0]?.data || [], // Ensure it doesn't break if `data` is missing
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in getPropertyList...');
    return catchHandling(error);
  }
};


export const assignPropertys = async (
  body: addUserAndAssignProperty,
): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const response = await Endpoint.post(`/addUserAndAssignProperty`, body);
    return {
      status: response.data.success,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log(error, 'error');
    return catchHandling(error);
  }
};

export const propertyLeaveRequest = async (
  leaveRequest: string,
): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const url = `/MyPropertyLeaveRequest?leaveRequest=${leaveRequest}`;

    const response = await Endpoint.get(url);
    // console.log('BODY INSIDE getPropertyList', JSON.stringify(response));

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

export const viewOneLeaveRequest = async (
  leaveId: string,
): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const url = `/viewOneLeaveRequest?leaveId=${leaveId}`;

    const response = await Endpoint.get(url);
    // console.log('BODY INSIDE getPropertyList', JSON.stringify(response));

    return {
      status: response.status,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in Create verify...');
    return catchHandling(error);
  }
};

export const updateUserLeaveRequest = async (
  leaveId: string,
  status: string,
  reason?: string, 

): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const url = `updateUserLeaveRequest?leaveId=${leaveId}&status=${status}`;

    const requestData = {
      leaveId: leaveId,
      status: status,
    };
  

    if (status === 'rejected' && reason) {
      requestData.reason = reason;
    }

    const response = await Endpoint.put(url, requestData);

    console.log(
      'Response Inside updateUserLeaveRequest',
      JSON.stringify(response),
    );

    return {
      status: response.status,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'Error in updateUserLeaveRequest...');
    return catchHandling(error);
  }
};

export const searchUser = async (
  body: UserVerifyOtp,
): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const response = await Endpoint.post(`/searchUser`, body);
    // console.log('BODY INSIDE getPropertyList', JSON.stringify(response));
    return {
      status: response.data.success,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in Create verify...');
    return catchHandling(error);
  }
};
export const getMyPropertyUsers = async (
  propertyId: string,
): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const url = `/getMyPropertyUsers?propertyId=${propertyId}`;
    console.log('Request URL:', url);

    const response = await Endpoint.get(url);
    // console.log('BODY INSIDE getPropertyList', JSON.stringify(response));

    return {
      status: response.status,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in Create verify...');
    return catchHandling(error);
  }
};


export const getMyPropertyLeaveRequest = async (
    typeRequest :'rented' | 'requested',
    search: string
  ): Promise<ServiceResponse<any>> => {
    try {
      console.log('Fetching property leave request with params:', { typeRequest, search });
  
      const url = `/MyPropertyLeaveRequest?leaveRequest=${typeRequest}&search=${search}`;
      
      const response = await Endpoint.get(url, {
        timeout: 10000,
      });
  
      console.log('Response received:', JSON.stringify(response.data));
  
      return {
        status: response.status,
        message: response.data.message || 'Success',
        response: response.data.data || null,
      };
    } catch (error: any) {
      console.error('Error in getMyPropertyLeaveRequest:', error);
      return catchHandling(error);
    }
  };


  export const viewPropertyDetails = async (
    propertyId: string,
  ): Promise<ServiceResponse<userLoginResponseType>> => {
    try {
      const url = `/viewPropertyDetails?propertyId=${propertyId}`;
  
      const response = await Endpoint.get(url);
      // console.log('BODY INSIDE getPropertyList', JSON.stringify(response));
  
      return {
        status: response.data.success,
        message: response.data.message,
        response: response.data.data,
      };
    } catch (error) {
      console.log(JSON.stringify(error), 'error in Create verify...');
      return catchHandling(error);
    }
  };

 