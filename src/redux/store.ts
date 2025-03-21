import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UserSlice from '../redux/user.slice/index';
import ProfileNavigator from '../navigations/ProfileNavigator';
import { useDispatch, useSelector } from 'react-redux';
import ProfileSlice from "../redux/profile.slice/index"
import staticContent from '../redux/static.slice'
import complaintSlice from '../redux/complaint.slice';
import foodSlice from '../redux/food.slice';
import CreatePropertySlice from '../redux/CreateProperty.slice'
import chatSlice from "../redux/chat.slice"
import fcmSlice from "../fcmSlice"

const RootReducers = combineReducers({
  user: UserSlice,
  profile: ProfileSlice,
  staticContent: staticContent,
  Complaint: complaintSlice,
  CreateProperty: CreatePropertySlice,
  foodSlice: foodSlice,
  chat: chatSlice,
  fcm: fcmSlice

});
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: [],
};
const persistedReducer = persistReducer(persistConfig, RootReducers);


const Store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false, immutableCheck: false }),
});
export default Store;
export const persistor = persistStore(Store);

export type AppDispatch = typeof Store.dispatch;
export type RootState = ReturnType<typeof RootReducers>;
// export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
// export const useAppSelector = useSelector.withTypes<RootState>()
