import AsyncStorage from "@react-native-async-storage/async-storage";
import { catchHandling, Endpoint } from "../../Config/Config";
import { ComplaintId, Status, userLoginResponseType, updateStatus, addDisputelandLord, DisputeId } from "../../Interfaces/interface";
import { ServiceResponse } from "../../utils/utli";
import { Update } from "@reduxjs/toolkit";
import axios from "axios";
import { Asset } from "react-native-image-picker";


export const getCompliants = async (): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const response = await Endpoint.get(`/getMyComplaints`);


    return {
      status: response?.data?.success,
      message: response?.data?.message,
      response: response?.data?.data[0].data,
    };
  }
  catch (error) {
    console.log(error, 'error in getCompliants');
    return catchHandling(error);
  }
}

export const uploadComplaintImage = async (image: Asset): Promise<ServiceResponse<any>> => {
  console.log("inside uploadComplaintImage", image);

  try {
    // const formData = new FormData();
    // formData.append("file", {
    //   uri: image?.path,
    //   name: image.fileName,
    //   type: image?.mime,
    // });

    const response = await axios.post('https://homies4u.in/api/v1/user/uploadImg', image, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Response upload image:", response.data);

    return {
      status: response.data.code,
      message: response.data.message,
      response: response.data.data,
    };
  } catch (error) {
    console.log("Error in uploadComplaintImage:", JSON.stringify(error));
    return catchHandling(error);
  }
};


export const getDispute = async (): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const response = await Endpoint.get(`/getAllDisputeslandLord?sendBy=landLord`);
    console.log("getDispute response", JSON.stringify(response));

    return {
      status: response.data.success,
      message: response.data.message,
      response: response?.data?.data[0].data,
    };
  }
  catch (error) {
    console.log(error, 'error in getCompliants');
    return catchHandling(error);
  }
}



export const userRequest = async (body: ComplaintId): Promise<ServiceResponse<userLoginResponseType>> => {
  try {
    const response = await Endpoint.get(`/getOneComplaint?complaintId=${body.complaintId}`);
    console.log("getone comp response", JSON.stringify(response));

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
export const userfilter = async (body: Status): Promise<ServiceResponse<userLoginResponseType>> => {
  console.log("BODY INSIDE userValidateStatus", body);
  try {
    // Assuming body contains a property 'complaintId'
    const response = await Endpoint.get(`/filterComplaints`);
    // console.log("BODY INSIDE response", JSON.stringify(response));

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

export const updateComplaintStatus = async (body: updateStatus): Promise<ServiceResponse<userLoginResponseType>> => {
  console.log("BODY INSIDE updateComplaintStatus", body);
  try {
    // Make a PUT request to update the complaint status
    const response = await Endpoint.put(`/updateStatusComplaint?status=${body.status}&complaintId=${body.complaintId}`);

    // console.log("BODY INSIDE response", response);

    return {
      status: response.status,
      message: response.data.message,
      response: response?.data
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in updating complaint status...');
    return catchHandling(error);
  }
};
export const userDispute = async (body: addDisputelandLord): Promise<ServiceResponse<addDisputelandLord>> => {
  try {

    const response = await Endpoint.post(`/addDisputelandLord`, body);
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


export const deleteComplaint = async (body: ComplaintId): Promise<ServiceResponse<userLoginResponseType>> => {
  console.log("body>>", JSON.stringify(body));

  try {
    const response = await Endpoint.delete(`/deleteComplaint?complaintId=${body?.complaintId}`);

    return {
      status: response.status,
      message: response.data.message,
      response: response?.data
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in deleteComplaint...');
    return catchHandling(error);
  }
};


export const deleteDispute = async (body: DisputeId): Promise<ServiceResponse<userLoginResponseType>> => {
  // console.log("body>>",JSON.stringify(body));

  try {
    const response = await Endpoint.delete(`/deleteDisputelandLord?disputeId=${body.disputeId}`);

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

// export const myLeadRequests = async (): Promise<ServiceResponse<userLoginResponseType>> => {

//   try {
//       const response = await Endpoint.get(`/myLeadRequests`);
//       // console.log("BODY INSIDE response", JSON.stringify(response));

//       return {
//           status: response.status,
//           message: response.data.message,
//           response: response?.data?.data,
//         };
//   } catch (error) {
//       console.log(JSON.stringify(error), 'error in Create verify...');
//       return catchHandling(error);
//   }
// };

export const myLeadRequests = async (
  page?: number
): Promise<ServiceResponse<userLoginResponseType>> => {
  console.log("inside params",page);
  
  try {
    const response = await Endpoint.get('/myLeadRequests', {
      params: page ? { page } : {},
    });

    return {
      status: response.status,
      message: response.data.message,
      response: response?.data?.data,
    };
  } catch (error) {
    console.log(JSON.stringify(error), 'error in Create verify...');
    return catchHandling(error);
  }
};
