import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { ScreenDimensions } from '../utils/DimensionApi';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';


const Video: React.FC = () => {
  const videoarray: (null | undefined)[] = new Array(3).fill(null); 

  return (
    <View style={styles.container}>
      <Text style={styles.amenttxt}>Virtual Videos</Text>
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          marginTop: 5,
          marginLeft: 5,
        }}>
        {videoarray.map((_, index) => (
          <Image
            key={index}
            source={Img.newvideoicon}
            style={{
              width: ScreenDimensions.screenWidth * 0.26,
              height: ScreenDimensions.screenHeight * 0.1,
              borderRadius: 10,
              marginLeft: 10,
            }}
          />
        ))}
      </TouchableOpacity>
    </View>
  );
};

export default Video;

const styles = StyleSheet.create({
  container: {
    // marginTop:10
  },
  amenttxt: {
    fontSize: 14,
    fontFamily: FontText.medium,
    color: Color.black,
    marginLeft: 10,
    marginTop: 10,
  },
});
