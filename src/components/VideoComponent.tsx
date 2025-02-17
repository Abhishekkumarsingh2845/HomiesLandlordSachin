import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker'; // Assuming you're using this for both image and video selection
import { Img } from '../utils/ImagePath';

// Define the props for this component
interface VideoUploadComponentProps {
  onVideoUpload: (videoUrl: string) => void; 
}

const VideoUploadComponent: React.FC<VideoUploadComponentProps> = ({ onVideoUpload }) => {

  // Open camera to record video
  const chooseVideoFromCamera = () => {
    ImagePicker.openCamera({
      mediaType: 'video', // Set media type to 'video' for video capture
      videoStabilizationMode: 1, // Optional: stabilizes the video
      maxDuration: 60, // Optional: restricts the video duration to 60 seconds
    }).then(video => {
      console.log('Video from camera:', video);
      onVideoUpload(video?.path); // Pass the video URL to the parent component
    }).catch(error => {
      console.error('Error capturing video from camera:', error);
    });
  };

  // Open gallery to pick a video
  const chooseVideoFromGallery = () => {
    ImagePicker.openPicker({
      mediaType: 'video', // Set media type to 'video' for picking videos
    }).then(video => {
      console.log('Video from gallery:', video);
      onVideoUpload(video?.path); // Pass the video URL to the parent component
    }).catch(error => {
      console.error('Error picking video from gallery:', error);
    });
  };

  return (
    <View style={{ marginTop: 20, alignItems: 'center' }}>
      <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 10 }}>Upload Virtual Video</Text>

      {/* Image or video preview, here we are using a static image for the placeholder */}
      <View style={{ marginBottom: 15, alignItems: 'center' }}>
        <Image
          source={Img.upload} // Replace with your placeholder image
          style={{ width: 100, height: 100, marginBottom: 10 }} 
        />

        <Text style={{ fontSize: 14, color: '#666' }}>Upload a video for your virtual tour</Text>
      </View>

      {/* Buttons to trigger video selection */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: '100%' }}>
        <TouchableOpacity onPress={chooseVideoFromCamera}>
          <Text style={{ color: '#007BFF' }}>Capture Video</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={chooseVideoFromGallery}>
          <Text style={{ color: '#007BFF' }}>Choose from Gallery</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VideoUploadComponent;
