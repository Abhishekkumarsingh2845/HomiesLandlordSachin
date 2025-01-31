import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {  ContactDetailProps, getStaticContentResponse } from "../../Interfaces/interface";
import {  staticContent ,contact, deletes, logout} from "../static.slice/networks";
import { ServiceResponse } from "../../utils/utli";

export const getStaticContent = createAsyncThunk('/landLordAboutUsContent', staticContent);
export const getcontact = createAsyncThunk('/landLordContactUsContent',contact)
export const getdeletes = createAsyncThunk('/deleted',deletes)
export const getlogout = createAsyncThunk('/logoutLandLord',logout)
const intialData = {
    staticContentData:null,
    contactData:null
};

const StaticContent = createSlice({
    name: 'staticContent',
    initialState: intialData,
    reducers: {},
    extraReducers(builder) {
       
        builder.addCase(getStaticContent.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
            if (payload && payload?.status === 200 && payload?.response) {
                state.staticContentData = payload?.response
            }
        });
        builder.addCase(getcontact.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
            if (payload && payload?.status === 200 && payload?.response) {
                state.contactData = payload?.response
            }
        });
        builder.addCase(getdeletes.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
        
        });
        builder.addCase(getlogout.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
        
        });
    },
});

export default StaticContent.reducer;