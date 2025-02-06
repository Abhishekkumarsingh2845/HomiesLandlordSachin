import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {
  ContactDetailProps,
  getStaticContentResponse,
  IUserProfile,
  userLoginResponseType,
} from '../../Interfaces/interface';
import {ServiceResponse} from '../../utils/utli';
import {getProfileCall} from './networks';

export const getProfile = createAsyncThunk('/landLordProfile', getProfileCall);

type intialStateProp = {
  userProfile: IUserProfile | null;
};
const intialState: intialStateProp = {
  userProfile: null,
};

const ProfileSlice = createSlice({
  name: 'ProfileSlice',
  initialState: intialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(
      getProfile.fulfilled,
      (state, {payload}: {payload: ServiceResponse<userLoginResponseType>}) => {
        // console.log('payload', JSON.stringify(payload));
        if (payload && payload?.status === true) {
          state.userProfile = payload?.response;
        }

        return state;
      },
    );
    builder.addCase(
      getProfile.rejected,
      (
        state,
        {payload}: {payload: ServiceResponse<getStaticContentResponse>},
      ) => {
        console.log('payload rejected ', payload?.response);
        if (payload?.status) {
          state.userProfile = payload.response;
        }
        return state;
      },
    );
  },
});

export default ProfileSlice.reducer;
