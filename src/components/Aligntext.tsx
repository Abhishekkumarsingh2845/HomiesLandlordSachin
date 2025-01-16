import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';

const Aligntext = ({detailtxt}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-start'
      }}>
      <View
        style={{
          width: 3,
          height: 3,
          backgroundColor: '#7D7D7D',
          borderRadius: 10,
          marginTop:8
        }}
      />
      <Text style={{marginLeft: 10,fontSize:12,fontFamily:FontText.light,color:Color.clr73,lineHeight:22}}>{detailtxt}</Text>
    </View>
  );
};

export default Aligntext;

const styles = StyleSheet.create({});