import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  UserCreate,
  userLoginResponseType,
  UserVerifyOtp,
} from '../../Interfaces/interface';
import { addSubLanlord, OTPValidate, userCreate, userLogin, userOTPValidate, userValidateOTP } from './user.networks';
import { State } from 'react-native-gesture-handler';
import { ServiceResponse } from '../../utils/utli';

export const userAuthentication = createAsyncThunk('/loginLandLord', userLogin);
export const userValidation = createAsyncThunk(
  '/sendOtplandLord',
  userValidateOTP,
);
export const userCreates = createAsyncThunk(
  '/updateLandLordProfile',
  userCreate,
);
export const subLandLordCreate = createAsyncThunk(
  '/createSubLandLord',
  addSubLanlord,
);
export const validateOTP = createAsyncThunk(
  '/verifyOtplandLord',
  OTPValidate,
);

const intialData = {
  token: '',
  otp: '',
  profileData: null,
  isExist: false,
  subLandLord: null,
  userId : null,
  type: ""
};
const UserSlice = createSlice({
  name: 'user',
  initialState: intialData,
  reducers: {
    clearToken: state => {
      console.log('shivam');
      state.token = null;
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
      setType: (state, action) => {
      state.type = action.payload;
    }
  },

  extraReducers(builder) {
    builder.addCase(
      userAuthentication.fulfilled,
      (state, { payload }: { payload: ServiceResponse<userLoginResponseType> }) => {
        if (payload && payload?.status === true) {
          state.token = payload?.response?.jwtToken;
          state.userId = payload?.response?._id;
          state.type = payload?.response?.type
        }

        return state;
      },
    );
    builder.addCase(
      userValidation.fulfilled,
      (state, { payload }: { payload: ServiceResponse<UserVerifyOtp> }) => {
        if (payload && payload?.status === 200) {
          state.otp = payload?.response?.data?.otp;
          state.isExist = payload?.response?.data?.isExist;

        }
      },
    );
    builder.addCase(
      userCreates.fulfilled,
      (state, { payload }: { payload: ServiceResponse<UserCreate> }) => {
        if (payload && payload?.status === 200) {
          // console.log('payloaddddd',JSON.stringify(payload));

          state.profileData = payload?.response
        }
      },
    );
    builder.addCase(
      subLandLordCreate.fulfilled,
      (state, { payload }: { payload: ServiceResponse<UserCreate> }) => {

        if (payload && payload?.status === 200) {


          state.subLandLord = payload?.response
        }
      },
    );
    builder.addCase(
      validateOTP.fulfilled,
      (state, { payload }: { payload: ServiceResponse<UserCreate> }) => {

        if (payload && payload?.status === 200) {


          state.subLandLord = payload?.response
        }
      },
    );
  },
});
export const { clearToken,setUserId,setType } = UserSlice.actions;

export default UserSlice.reducer;
