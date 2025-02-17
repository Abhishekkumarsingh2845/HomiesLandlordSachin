import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
    IUserDispute,
    IUserProfile,
    userLoginResponseType,
} from '../../Interfaces/interface';
import { ServiceResponse } from '../../utils/utli';
import { getCompliants, getDispute, userRequest, userfilter, updateComplaintStatus, userDispute, uploadComplaintImage, deleteComplaint, deleteDispute } from '../complaint.slice/compliant.networks';
import { createLandlordProperty, deleteLandlordProperty, getLandlordProperty } from './network';

export const propertyCreate = createAsyncThunk('/landlord/createProperty', createLandlordProperty);
export const landlordProperty = createAsyncThunk('/landlord/getPropertyList', getLandlordProperty);
export const dellandlordProperty = createAsyncThunk('/deleteProperty', deleteLandlordProperty);


type intialStateProp = {
    createdPropData: null;
    propertyData : null
};

const intialState: intialStateProp = {
    createdPropData: null,
    propertyData: null

};

const CreatePropertySlice = createSlice({
    name: 'CreateProperty',
    initialState: intialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(
            propertyCreate.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
                if (payload && payload?.status === true) {
                    state.createdPropData = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            landlordProperty.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
                // console.log('payload>>>>', JSON.stringify(payload));
                
                if (payload && payload?.status === 200) {
                    state.propertyData = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            dellandlordProperty.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
                // console.log('payload>>>>', JSON.stringify(payload));
                
                if (payload && payload?.status === 200) {
                    // state.propertyData = payload?.response;
                }
                return state;
            },
        );
    },
});

export default CreatePropertySlice.reducer;
