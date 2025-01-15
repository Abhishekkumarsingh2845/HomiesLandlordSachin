import { StyleSheet, Text, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import React from 'react';

import { useNavigation } from '@react-navigation/native';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';

// Define the types for the props
interface PrimaryBtnProps {
  txt: string; 
  destination: string; 
  clr?: string; 
  bgcolor: string; 
  brdcolor?: string;
  brdwdth?: number; 
  mgntop?: number; 
}

const PrimaryBtn: React.FC<PrimaryBtnProps> = ({
  txt,
  destination,
  clr = Color.white,
  bgcolor,
  brdcolor,
  brdwdth,
  mgntop
}) => {
  const navigation = useNavigation();

  const handleNavigation = () => {
    if (destination) {
      navigation.navigate(destination);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: bgcolor,
          borderColor: brdcolor,
          borderWidth: brdwdth, 
          marginTop: mgntop,
        },
      ]}
      onPress={handleNavigation}
    >
      <Text style={[styles.txt, { color: clr }]}>{txt}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryBtn;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    paddingVertical: 15,
    borderRadius: 8,
    alignSelf:"center"
  } as ViewStyle,
  txt: {
    alignSelf: 'center',
    fontSize: 16,
    fontWeight: '500',
    fontFamily:FontText.medium
  } as TextStyle,
});
