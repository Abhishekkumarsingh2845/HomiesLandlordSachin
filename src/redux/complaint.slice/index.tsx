import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  IUserDispute,
  IUserProfile,
  userLoginResponseType,
} from '../../Interfaces/interface';
import { ServiceResponse } from '../../utils/utli';
import { getCompliants, getDispute, userRequest, userfilter, updateComplaintStatus, userDispute, uploadComplaintImage, deleteComplaint, deleteDispute, myLeadRequests } from '../complaint.slice/compliant.networks';

export const getMyComplaints = createAsyncThunk('/getMyComplaints', getCompliants);
export const getMyDispute = createAsyncThunk('/getDispute', getDispute);
export const getMyRequest = createAsyncThunk('/getMyRequest', userRequest);
export const getMyFilter = createAsyncThunk('/getMyFilter', userfilter)
export const getMyUpate = createAsyncThunk('/getMyUpate', updateComplaintStatus)
export const getDisputelandLord = createAsyncThunk('/DisputelandLord', userDispute)
export const getUpload = createAsyncThunk('/Upload', uploadComplaintImage)
export const getMyDelete = createAsyncThunk('/getMyDelete', deleteComplaint);
export const getDeleteDis = createAsyncThunk('/getDeleteDis', deleteDispute)
export const getmLeadRequests = createAsyncThunk('/myLeadRequests',myLeadRequests)


type intialStateProp = {
  userComplaint: IUserProfile | null;
  uploadedImageUrl: string | null;
  userDispute: IUserDispute | null;
  oneComplaintDetail: IUserDispute | null;
  filterComplaint: IUserDispute | null;
};

const intialState: intialStateProp = {
  userComplaint: null,
  userDispute: null,
  uploadedImageUrl: null,
  oneComplaintDetail: null,
  filterComplaint: null

};

const ComplaintSlice = createSlice({
  name: 'Compliant',
  initialState: intialState,
  reducers: {
    resetUploadedImageUrl(state) {
      state.uploadedImageUrl = null;
    },
  },
  extraReducers(builder) {
    builder.addCase(
      getMyComplaints.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        if (payload && payload?.status === true) {
          state.userComplaint = payload?.response;
        }
        return state;
      },
    );
    builder.addCase(
      getMyDispute.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        console.log('Payload from getMyDispute:', payload); // Log the payload from API response
        if (payload && payload?.status === true) {
          state.userDispute = payload?.response;

        }
        return state;
      },)



    builder.addCase(
      getMyRequest.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {


        if (payload && payload?.status === 200) {
          state.oneComplaintDetail = payload?.response ?? [];

        }
        return state;
      },)
    builder.addCase(
      getMyFilter.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        console.log(JSON.stringify(payload), 'payload in getMyRequest');
        if (payload && payload?.status === 200) {
          state.filterComplaint = payload?.response ?? [];
        }
        return state;
      },)



    builder.addCase(
      getMyUpate.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        if (payload && payload?.status === true) {
          console.log("response inside 80", JSON.stringify(payload));

        }
        return state;
      },)
    builder.addCase(
      getDisputelandLord.fulfilled,
      (state, { payload }: { payload: ServiceResponse<addDisputelandLord> }) => {
        if (payload && payload?.status === true) {
        }
        return state;
      },)
    builder.addCase(
      getUpload.fulfilled,
      (state, { payload }: { payload: ServiceResponse<any> }) => {
        console.log('inside getUpload', JSON.stringify(payload));
          state.uploadedImageUrl = payload.response;
        return state;
      }

    );
    builder.addCase(
      getMyDelete.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        if (payload && payload?.status === true) {
        }
        return state;
      },)
    builder.addCase(
      getDeleteDis.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        if (payload && payload?.status === true) {
        }
        return state;
      },)
      builder.addCase(
        getmLeadRequests.fulfilled,
        (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
          if (payload && payload?.status === true) {
          }
          
          return state;
        },)
  

  }
});
export const { resetUploadedImageUrl } = ComplaintSlice.actions;
export default ComplaintSlice.reducer;
