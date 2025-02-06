import { Platform, ToastAndroid } from "react-native"
import Toast from "react-native-toast-message";


export type ToastType = 'success' | 'error' | 'info';

// Define the TOAST_TYPE object
export const TOAST_TYPE = {
  Success: 'success' as ToastType,
  Error: 'error' as ToastType,
  Info: 'info' as ToastType,
};

type showToastProps = {
    type: 'success' | 'error' | 'info',
    text1: string,
    text2: string,

}

export const showToast = (type: ToastType,text2:string,text1:string = "Warning") => {
  // console.log("type",type,text1,text2);
    if (Platform.OS === 'ios') {
      Toast.show({
        type,
        text1,
        text2,
      });
    } else if (Platform.OS === 'android') {
      ToastAndroid.showWithGravity(
        text2,
        ToastAndroid.SHORT,
        ToastAndroid.BOTTOM,
      );
    }
  };