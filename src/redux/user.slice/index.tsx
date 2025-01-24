import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {
  UserCreate,
  userLoginResponseType,
  UserVerifyOtp,
} from '../../Interfaces/interface';
import {userCreate, userLogin, userValidateOTP} from './user.networks';
import {State} from 'react-native-gesture-handler';
import { ServiceResponse } from '../../utils/utli';

export const userAuthentication = createAsyncThunk('/loginLandLord', userLogin);
export const userValidation = createAsyncThunk(
  '/validationAndSendOtpLandLord',
  userValidateOTP,
);
export const userCreates = createAsyncThunk(
  '/updateLandLordProfile',
  userCreate,
);

const intialData = {
  token: '',
  otp: '',
};
const UserSlice = createSlice({
  name: 'user',
  initialState: intialData,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(
      userAuthentication.fulfilled,
      (state, {payload}: {payload: ServiceResponse<userLoginResponseType>}) => {
        // console.log('payload',JSON.stringify(payload));
        if (payload && payload?.status === true) {
          state.token = payload?.response?.jwtToken;
        }

        return state;
      },
    );
    builder.addCase(
      userValidation.fulfilled,
      (state, {payload}: {payload: ServiceResponse<UserVerifyOtp>}) => {
        console.log('inside userValidation>>>', JSON.stringify(payload));
        if (payload && payload?.status ===  200) {
          state.otp = payload?.response?.data?.otp;
        }
      },
    );
    builder.addCase(
      userCreates.fulfilled,
      (state, {payload}: {payload: ServiceResponse<UserCreate>}) => {},
    );
  },
});

export default UserSlice.reducer;
