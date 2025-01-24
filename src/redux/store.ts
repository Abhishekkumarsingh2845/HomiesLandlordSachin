import { configureStore, combineReducers, } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UserSlice from '../redux/user.slice/index'

const RootReducers = combineReducers({
  user: UserSlice
});
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  blacklist: []
};
const persistedReducer = persistReducer(persistConfig, RootReducers);
export type AppDispatch = typeof Store.dispatch
export type RootState = ReturnType<typeof RootReducers>;

const Store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false, immutableCheck: false, }),
})
export default Store;
export const persistor = persistStore(Store);