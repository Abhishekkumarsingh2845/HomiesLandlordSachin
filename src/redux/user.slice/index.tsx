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
  LandLord_id: '',
  phone: '',
  profileImage: '',
  adminApproval: '',
  isBlocked: false,
  fcmToken: {
    deviceType: '',
    deviceToken: '',
  }
  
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
        // if (payload && payload?.status === true) {
        //   state.token = payload?.response?.jwtToken;
        // }
        if (payload && payload?.status === true) {
          const data = payload?.response?.data;
          state.token = data?.jwtToken || '';
          state.LandLord_id = data?.LandLord_id || '';
          state.phone = data?.phone || '';
          state.profileImage = data?.profileImage || '';
          state.adminApproval = data?.adminApproval || '';
          state.isBlocked = data?.isBlocked || false;
          state.fcmToken = data?.fcmToken || { deviceType: '', deviceToken: '' };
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
