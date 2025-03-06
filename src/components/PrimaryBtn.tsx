import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import React from 'react';

import { useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';

// Define the types for the props
interface PrimaryBtnProps {
  txt: string;
  destination?:string | { screen: string; params?: object };
  clr?: string;
  bgcolor: string;
  brdcolor?: string;
  brdwdth?: number;
  mgntop?: number | string;
  mgnBtm?: number,
  onPress : () => void
  loading : boolean,
  customStyle?:object
}

const PrimaryBtn: React.FC<PrimaryBtnProps> = ({
  txt,
  destination,
  clr = Color.white,
  bgcolor,
  brdcolor,
  brdwdth,
  mgntop,
  mgnBtm,
  onPress,
  loading,
  customStyle
  
}) => {
  const navigation = useNavigation();

  const handleNavigation = () => {
    // if (destination) {
    //   navigation.navigate(destination);
    // }
    if (typeof destination === 'string') {
      // Navigate to the screen directly if destination is a string
      navigation.navigate(destination);
    } else if (destination && destination.screen) {
      // If destination is an object, navigate using screen and optional params
      navigation.navigate(destination.screen, destination.params);
    };
  }

  const handlePress = () => {
    // Call the custom onPress function first
    onPress();
    // Then call the navigation logic
    handleNavigation();
  }

  return (
    <TouchableOpacity
    activeOpacity={0.7}
      style={[
        styles.container,
        {
          backgroundColor: bgcolor,
          borderColor: brdcolor,
          borderWidth: brdwdth,
          marginTop: mgntop,
          marginBottom: mgnBtm
        },
        customStyle
      ]}
      onPress={handlePress} 
      // onPress={handleNavigation}
    >
      
      <Text style={[styles.txt, { color: clr }]}>{loading ? <ActivityIndicator  color={Color.white}/> :  txt}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryBtn;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    height:50,
    borderRadius: 8,
    alignSelf: "center",
    alignItems:"center",
    justifyContent:"center"
  } as ViewStyle,
  txt: {
    alignSelf: 'center',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FontText.medium
  } as TextStyle,
});
