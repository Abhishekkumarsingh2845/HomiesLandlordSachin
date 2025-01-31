import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {  ContactDetailProps, getStaticContentResponse } from "../../Interfaces/interface";
import {  staticContent ,contact, deletes, logout,privacyPolicy, termCondition} from "../static.slice/networks";
import { ServiceResponse } from "../../utils/utli";

export const getStaticContent = createAsyncThunk('/landLordAboutUsContent', staticContent);
export const getcontact = createAsyncThunk('/landLordContactUsContent',contact)
export const getdeletes = createAsyncThunk('/deleted',deletes)
export const getlogout = createAsyncThunk('/logoutLandLord',logout)
export const getPrivacy = createAsyncThunk('/Privacy',privacyPolicy)
export const getTerm = createAsyncThunk('/Term',termCondition)
const intialData = {
    staticContentData:null,
    contactData:null,
    privacy:null,
    terms: null
};

const StaticContent = createSlice({
    name: 'staticContent',
    initialState: intialData,
    reducers: {},
    extraReducers(builder) {
       
        builder.addCase(getStaticContent.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
            if (payload && payload?.status === true && payload?.response) {
                state.staticContentData = payload?.response
            }
        });
        builder.addCase(getcontact.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
            if (payload && payload?.status === true && payload?.response) {
                state.contactData = payload?.response
            }
        });
        builder.addCase(getPrivacy.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
            if (payload && payload?.status === true && payload?.response) {
                state.privacy = payload?.response
            }
        });
        builder.addCase(getTerm.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
            if (payload && payload?.status === true && payload?.response) {
                state.terms = payload?.response
            }
        });
       
        builder.addCase(getdeletes.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
        
        });
        builder.addCase(getlogout.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
        
        });
    },
});

export default StaticContent.reducer;