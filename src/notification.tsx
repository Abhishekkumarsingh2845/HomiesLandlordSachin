import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid } from 'react-native';
import { useDispatch } from 'react-redux';
import { setFcmToken } from './fcmSlice';

export async function requestUserPermissionForNotification() {
    const authStatus = await messaging().requestPermission();
    const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
        console.log('Authorization status:', authStatus);
    }
}

export const getToken = async () => {
    try {
        const FCMToken = await messaging().getToken();
        if (FCMToken) {
            const dispatch = useDispatch();
            dispatch(setFcmToken(FCMToken));
        }
    } catch (error) {
        console.log("error in getToken", error);

    }

}

