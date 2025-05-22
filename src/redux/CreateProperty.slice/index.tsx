import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
    IUserDispute,
    IUserProfile,
    userLoginResponseType,
} from '../../Interfaces/interface';
import { ServiceResponse } from '../../utils/utli';
import { getCompliants, getDispute, userRequest, userfilter, updateComplaintStatus, userDispute, uploadComplaintImage, deleteComplaint, deleteDispute } from '../complaint.slice/compliant.networks';
import { createLandlordProperty, deleteLandlordProperty, deleteSubLandLord, fullProperty, getLandlordNearByProperty, getLandlordProperty, getPropertyDetails, getSubLandLord, getSubLandlordProperty, likeLandlordProperty, updateLandLordProperty } from './network';

export const propertyCreate = createAsyncThunk('/landlord/createProperty', createLandlordProperty);
export const landlordProperty = createAsyncThunk('/landlord/getPropertyList', getLandlordProperty);
export const dellandlordProperty = createAsyncThunk('/deleteProperty', deleteLandlordProperty);
export const likeProperty = createAsyncThunk('/likeproperty', likeLandlordProperty);
export const getNearByProperty = createAsyncThunk('/loandLordNearby', getLandlordNearByProperty);
export const propertyDetails = createAsyncThunk('/viewPropertyDetails', getPropertyDetails);
export const propertyFull = createAsyncThunk('/updateStatusOfFULL', fullProperty);
export const propertyUpdate = createAsyncThunk('/updateProperty', updateLandLordProperty);
export const propertySublanlorddelete = createAsyncThunk('/deleteSubLandLord', deleteSubLandLord);
export const propertySubLanlord = createAsyncThunk('/getMyPropertySubLandLord', getSubLandLord);
export const subLandlord = createAsyncThunk('/getSunlandlordProperties?subLandLordId', getSubLandlordProperty);

type intialStateProp = {
    createdPropData: null;
    propertyData: null;
    propertyDetail: null
};

const intialState: intialStateProp = {
    createdPropData: null,
    propertyData: null,
    propertyDetail: null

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
        builder.addCase(
            likeProperty.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
                // console.log('payload>>>>', JSON.stringify(payload));

                if (payload && payload?.status === 200) {
                    // state.propertyData = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            getNearByProperty.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
                // console.log('payload>>>>', JSON.stringify(payload));

                if (payload && payload?.status === 200) {
                    // state.propertyData = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            propertyDetails.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {

                if (payload && payload?.status === 200) {
                    state.propertyDetail = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            propertyFull.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {

                if (payload && payload?.status === 200) {
                    state.propertyDetail = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            propertyUpdate.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {

                if (payload && payload?.status === 200) {
                    state.propertyDetail = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            propertySublanlorddelete.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {

                if (payload && payload?.status === 200) {
                    state.propertyDetail = payload?.response;
                }
                return state;
            },
        );
        builder.addCase(
            propertySubLanlord.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {

                if (payload && payload?.status === 200) {
                    state.propertyDetail = payload?.response;
                }
                return state;
            },
        );
         builder.addCase(
            subLandlord.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {

                if (payload && payload?.status === 200) {
                    state.propertyDetail = payload?.response;
                }
                return state;
            },
        );
    },
});

export default CreatePropertySlice.reducer;
