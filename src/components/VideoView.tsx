import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useRef, useState } from 'react';
import { ScreenDimensions } from '../utils/DimensionApi';
import { Img } from '../utils/ImagePath';
import { FontText } from '../utils/CustomFont';
import { Color } from '../utils/colors';
import Video, { VideoRef } from 'react-native-video';


const VideoView: React.FC = ({ data }) => {
  const videoarray: (null | undefined)[] = data?.property_videos || null;
  console.log("dataaaa>>>>", JSON.stringify(data?.property_videos[0]));
  const videoRef = useRef<VideoRef>(null);
  const [videoLoading, setVideoLoading] = useState<boolean>(false);

  return (
    <View style={styles.container}>
      <Text style={styles.amenttxt}>Virtual Videos</Text>
      {/* <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-start',
          marginTop: 5,
          marginLeft: 5,
        }}> */}
      
         {data?.property_videos?.length > 0 ? <Video
            source={{ uri: data?.property_videos[0] }}
            ref={videoRef}
            onBuffer={() => {
              // console.log("Video is buffering");
            }}
            onError={(error: string) => {
              console.log("Video error:", error);
            }}
            style={styles.backgroundVideo}
            controls={true}
            repeat={false}
          /> :
          <Text>No video found</Text>
          }
     
      </View>
    // </View>
  );
};

export default VideoView;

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
  backgroundVideo: {
    width: 320,
    height: 180,
    resizeMode: 'stretch',
  },
});
