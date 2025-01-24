import { ActivityIndicator, Dimensions, Platform, StatusBar, Text, View } from "react-native";
import { useState,useEffect } from "react";



const deviceWidth = Dimensions.get('window').width;
const deviceHeight = Dimensions.get('window').height;
const uiDesignMinCompatibleDeviceWidth = 375; // iPhone SE (2nd Generation)
const uiDesignMinCompatibleDeviceHeight = 667; // iPhone SE (2nd Generation)
const TopSpace = (Platform.OS == 'ios') ? (deviceWidth > uiDesignMinCompatibleDeviceWidth) ? (deviceWidth * 0.04) : (deviceWidth * 0.02) : StatusBar.currentHeight
export const Spacing = {
    topSpace: TopSpace,
    bottomSpace: (deviceWidth > uiDesignMinCompatibleDeviceWidth) ? 20 : 4
}
export { deviceHeight, deviceWidth, TopSpace }


export interface ServiceResponse<T, P> {
    status: number,
    message: string | undefined,
    response: T,
    // resultRating?: P
}

// utils/phoneUtils.js

/**
 * @param {string} phone - The phone number to be formatted
 * @returns {string} - The formatted phone number
 */
export const formatPhoneNumber =  (phone: string): string=> {
    if (!phone || phone.length < 10) return phone;
  
    const firstPart = phone.slice(0, 4);  // Get the first 4 digits
    const lastPart = phone.slice(6);  // Get the last 4 digits
    return `${firstPart}XXXX${lastPart}`;  // Format as 8745XXXX2
  };
  




/**
 * Custom hook for countdown timer.
 * 
 * @param initialTime - The starting time in seconds.
 * @param onFinish - A callback function that is triggered when the timer finishes.
 * @returns timeLeft - The current time remaining.
 */
export const useCountdownTimer = (initialTime: number, onFinish: () => void) => {
  const [timeLeft, setTimeLeft] = useState<number>(initialTime);

  useEffect(() => {
    if (timeLeft === 0) {
      onFinish(); // Call onFinish when the timer hits 0
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer); // Cleanup the timer on unmount
  }, [timeLeft, onFinish]);

  return timeLeft;
};
