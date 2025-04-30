import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ContactDetailProps, getStaticContentResponse } from "../../Interfaces/interface";
import { staticContent, contact, deletes, logout, privacyPolicy, termCondition, getlandLordFaq, getNotificationList } from "../static.slice/networks";
import { ServiceResponse } from "../../utils/utli";

// Define the async thunks
export const getStaticContent = createAsyncThunk('/landLordAboutUsContent', staticContent);
export const getcontact = createAsyncThunk('/landLordContactUsContent', contact);
export const getdeletes = createAsyncThunk('/deleted', deletes);
export const getlogout = createAsyncThunk('/logoutLandLord', logout);
export const getPrivacy = createAsyncThunk('/Privacy', privacyPolicy);
export const getTerm = createAsyncThunk('/Term', termCondition);
export const landLordFaq = createAsyncThunk('/getFaqsForLandLord?appType=LandLord', getlandLordFaq);
export const notificationList = createAsyncThunk('getNotificationLandlord?userType=landlord', getNotificationList);

// Define initial state
const initialData = {
  staticContentData: null,
  contactData: null,
  privacy: null,
  terms: null,
  faq: null,
  notificationData : null
};

const StaticContent = createSlice({
  name: 'staticContent',
  initialState: initialData,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getStaticContent.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
      if (payload && payload.status === true && payload.response) {
        state.staticContentData = payload.response;
      }
    });
    
    builder.addCase(getcontact.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
      if (payload && payload.status === true && payload.response) {
        state.contactData = payload.response;
      }
    });
    
    builder.addCase(getPrivacy.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
      if (payload && payload.status === true && payload.response) {
        state.privacy = payload.response;
      }
    });
    
    builder.addCase(getdeletes.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
      if (payload && payload.status === true && payload.response) {
        state.terms = payload.response;
      }
    });
    
    builder.addCase(getlogout.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
      // Handle logout response if needed
    });
    
    builder.addCase(landLordFaq.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
      if (payload && payload.status === true && payload.response) {
        state.faq = payload.response;
      }
    });
    builder.addCase(notificationList.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
      // console.log('inside notificationList',payload);
      
      if (payload && payload.status === true && payload.response) {
        state.notificationData = payload.response;
      }
    });
  },
});

export default StaticContent.reducer;
