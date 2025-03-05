import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';
import Icon from 'react-native-vector-icons/FontAwesome';

interface AmenityProps {
  txt: string[];
  mrgnleft?: number;
  icon: React.ReactElement;
  isFromUserManagement: boolean
}

const Amenity: React.FC<AmenityProps> = ({ txt, mrgnleft = 0, icon, isFromUserManagement }) => {



  const amenityList = Array.isArray(txt) ? txt : [];
  console.log("amenitylist", JSON.stringify(amenityList));
  return (

    // <TouchableOpacity style={[styles.container, { marginLeft: mrgnleft }]}>
    //   {icon}
    //   <Text style={styles.amenitytxt}>{txt}</Text>
    // </TouchableOpacity>

    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>

        {amenityList.length > 0 ? (
          amenityList.map((amenity, index) => {
            // Default icon
            let amenityIcon = <Image source={require('../assets/Icons/amenity.png')}
              style={{ width: 25, height: 25, resizeMode: "contain" }}
            />;

            // Customize icon based on the amenity
            if (amenity === "Wi-fi") {
              amenityIcon = <Icon name="wifi" size={20} color="#000" />;
            } else if (amenity === "Parking") {
              amenityIcon = <Icon name="car" size={20} color="#000" />;
            }
            else if (amenity === "Pool") {
              amenityIcon = <Image source={require('../assets/Icons/pool.png')}
                style={{ width: 25, height: 25, resizeMode: "contain" }}
              />
            }
            else if (amenity === "Gym") {
              amenityIcon = <Image source={require('../assets/Icons/gymm.png')}
                style={{ width: 22, height: 22, resizeMode: "contain" }}
              />
            }
            else if (amenity === "Non-AC") {
              amenityIcon = <Image source={require('../assets/Icons/nonAc.png')}
                style={{ width: 25, height: 25, resizeMode: "contain" }}
              />
            }
            else if (amenity === "AC") {
              amenityIcon = <Image source={require('../assets/Icons/ac.png')}
                style={{ width: 25, height: 25, resizeMode: "contain" }}
              />
            }
            else {
              <Image source={require('../assets/Icons/amenity.png')}
                style={{ width: 25, height: 25, resizeMode: "contain" }}
              />
            }
            return (
              <View key={index} style={[styles.card, { marginHorizontal: 8, marginBottom: 10 }]}>
                {amenityIcon}
                <Text style={styles.amenitytxt}>{amenity}</Text>
              </View>
            );
          })
        ) : (
          // Fallback content if 'txt' is not an array or empty
          <Text style={styles.amenitytxt}>No amenities available</Text>
        )}
      </View>
    </ScrollView>

  );
};

export default Amenity;

const styles = StyleSheet.create({
  container: {
    width: "90%",
    flexDirection: "row",
    marginBottom: 5,
    alignItems: "center",
    // flexWrap: "wrap",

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
