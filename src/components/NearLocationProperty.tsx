import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';
import { deviceWidth } from '../utils/utli';



const NearLocationProperty: React.FC = ({ neraByData }: any) => {

  return (
    <TouchableOpacity >
      {neraByData && neraByData?.map(el => {

        return (
          <View style={[styles.container,{marginTop:10}]}>
            <Image source={el?.property_logo ? { uri: el?.property_logo } : Img.morehostelicon} style={{ width: 100, height: 80, borderRadius: 10 }} />

            <View style={styles.txtcontainer}>
              <Text style={styles.hosteltxt}>{el?.property_name}</Text>
              <Text style={[styles.addresstxt,{width:deviceWidth * 0.55}]}>{el?.address}</Text>
            </View>
          </View>
        )
      })}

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
    justifyContent:"center"
  },
  hosteltxt: {
    width: deviceWidth * 0.6,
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
