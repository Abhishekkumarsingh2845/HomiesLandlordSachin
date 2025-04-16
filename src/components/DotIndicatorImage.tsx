import React, {useState} from 'react';
import {Image, ScrollView, StyleSheet, View} from 'react-native';
import { deviceHeight } from '../utils/utli';

const DotIndicatorImg = ({
  images,
  width = 300,
  height = 150,
  activeDotColor = '#007BFF',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = event => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setActiveIndex(index);
  };

  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled // This makes images snap into place
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {images.map((img, index) => (
          <Image
            key={index}
            source={img}
            style={{ width, height }}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      <View style={styles.dotContainer}>
        {images.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === activeIndex && {backgroundColor: activeDotColor},
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default DotIndicatorImg;

const styles = StyleSheet.create({
  image: {
    resizeMode: 'cover',
    marginRight: 10, // Add spacing between images
    borderRadius: 10,
    // backgroundColor:"red"
  },
  horiscrollviewcontainer: {
    marginVertical: 20,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D3D3D3',
    marginHorizontal: 5,
  },
});