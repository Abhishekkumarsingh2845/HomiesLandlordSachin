import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../redux/store';
import { getNearByProperty } from '../redux/CreateProperty.slice';


const NearLocationProperty: React.FC = ({ neraByData }: any) => {

  return (
    <TouchableOpacity style={styles.container}>
      <Image source={neraByData?.property_images[0] ? neraByData?.property_images[0] : Img.morehostelicon} style={{ width: 100, height: 80, borderRadius: 10 }} />
      <View style={styles.txtcontainer}>
        <Text style={styles.hosteltxt}>{neraByData?.property_name}</Text>
        <Text style={styles.addresstxt}>{neraByData?.address}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default NearLocationProperty;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 10,
  },
  txtcontainer: {
    marginLeft: 15,
  },
  hosteltxt: {
    fontSize: 14,
    fontFamily: FontText.medium,
    color: Color.black,
  },
  addresstxt: {
    fontSize: 12,
    fontFamily: FontText.medium,
    color: Color.clr87,
    marginTop: 5,
  },
  rentcontainer: {
    fontSize: 14,
    fontFamily: FontText.bold,
    color: Color.black,
    marginTop: 5,
  },
});
