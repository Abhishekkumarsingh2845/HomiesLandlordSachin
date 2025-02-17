import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';
import Icon from 'react-native-vector-icons/FontAwesome';

interface AmenityProps {
  txt: string[];
  mrgnleft?: number;
  icon: React.ReactElement;
}

const Amenity: React.FC<AmenityProps> = ({ txt, mrgnleft = 0, icon }) => {
  console.log('txtttt', txt);

  return (
    // <TouchableOpacity style={[styles.container, { marginLeft: mrgnleft }]}>
    //   {icon}
    //   <Text style={styles.amenitytxt}>{txt}</Text>
    // </TouchableOpacity>

    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {txt.map((amenity, index) => {
          // Default icon
          let amenityIcon = <Icon name="check-circle" size={20} color="#0080ff" />;

          // Customize icon based on the amenity
          if (amenity === "Wi-fi") {
            amenityIcon = <Icon name="wifi" size={20} color="#000" />;
          } else if (amenity === "Parking") {
            amenityIcon = <Icon name="car" size={20} color="#000" />;
          }

          return (
            // Individual card for each amenity
            <View key={index} style={[styles.card, { marginLeft: index === 0 ? 10 : 15 }]}>
              {amenityIcon}
              <Text style={styles.amenitytxt}>{amenity}</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};

export default Amenity;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", 
    marginBottom:5
  },
  card: {
    // flexDirection: "row",
    backgroundColor: Color.white,
    alignItems: 'center',
    paddingVertical: 10,
    width: 60,
    borderRadius: 8,
    elevation: 1,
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
