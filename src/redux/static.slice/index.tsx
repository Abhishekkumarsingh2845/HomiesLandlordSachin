import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {  ContactDetailProps, getStaticContentResponse } from "../../Interfaces/interface";
import {  staticContent ,contact} from "../static.slice/networks";
import { ServiceResponse } from "../../utils/utli";

export const getStaticContent = createAsyncThunk('/landLordAboutUsContent', staticContent);
export const getcontact = createAsyncThunk('/landLordContactUsContent',contact)
const intialData = {
    StaticData: [],
};

const StaticContent = createSlice({
    name: 'staticContent',
    initialState: intialData,
    reducers: {},
    extraReducers(builder) {
       
        builder.addCase(getStaticContent.fulfilled, (state, { payload }: { payload: ServiceResponse<getStaticContentResponse> }) => {
            if (payload && payload?.status === 200 && payload?.response) {
                state.StaticData = payload?.response
            }
        });
        builder.addCase(getcontact.fulfilled, (state, { payload }: { payload: ServiceResponse<ContactDetailProps> }) => {
            if (payload && payload?.status === 200 && payload?.response) {
                state.StaticData = payload?.response
            }
        });
    },
});

export default StaticContent.reducer;