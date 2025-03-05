import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
    UserCreate,
    userLoginResponseType,
    UserVerifyOtp,
} from '../../Interfaces/interface';
import { State } from 'react-native-gesture-handler';
import { ServiceResponse } from '../../utils/utli';
import {getChatHistoryOfGrp, getlandLordGrp } from './network';

export const ChatHistoryOfparticularGrp = createAsyncThunk('/getOneGroupMessageLandLord', getChatHistoryOfGrp);
export const landlordGroup = createAsyncThunk('/getLandLordPropGroups', getlandLordGrp);

const intialData = {
    chatData: null,
};
const chatSlice = createSlice({
    name: 'chat',
    initialState: intialData,
    reducers: {
    },

    extraReducers(builder) {
        builder.addCase(
            landlordGroup.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
            },
        );
        builder.addCase(
            ChatHistoryOfparticularGrp.fulfilled,
            (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
            },
        );
    },
});

export default chatSlice.reducer;
