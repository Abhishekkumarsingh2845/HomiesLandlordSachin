import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';


interface AmenityProps {
  txt: string;
  mrgnleft?: number; 
  icon: React.ReactElement; 
}

const Amenity: React.FC<AmenityProps> = ({ txt, mrgnleft = 0, icon }) => {
  return (
    <TouchableOpacity style={[styles.container, { marginLeft: mrgnleft }]}>
      {icon}
      <Text style={styles.amenitytxt}>{txt}</Text>
    </TouchableOpacity>
  );
};

export default Amenity;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.white,
    alignItems: 'center',
    paddingVertical: 10,
    width: 70,
    borderRadius: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  amenitytxt: {
    fontSize: 11,
    fontFamily: FontText.light,
    color: Color.black,
    lineHeight: 16,
  },
});
