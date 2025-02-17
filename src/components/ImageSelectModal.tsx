import React from 'react';
import { Modal, View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import { Color } from '../utils/colors';  
import { Img } from '../utils/ImagePath';

interface ImageSelectModalProps {
  isVisible: boolean;
  closeModal: () => void;
  chooseCamera: () => void;
  chooseImageFromGallery: () => void;
}

const ImageSelectModal: React.FC<ImageSelectModalProps> = ({
  isVisible,
  closeModal,
  chooseCamera,
  chooseImageFromGallery,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={closeModal}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
            <Image source={Img.cancel} style={styles.closeIcon} />
          </TouchableOpacity>
          <Text style={styles.modalText}>Select Image</Text>
          <TouchableOpacity style={styles.btn} onPress={chooseCamera}>
            <Text style={styles.delete}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, { marginTop: 10,marginBottom:20 }]} onPress={chooseImageFromGallery}>
            <Text style={styles.delete}>Gallery</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
  },
  modalView: {
    width:"90%",
    alignSelf:"center",
    // width: 300,
    // height: 250,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  closeIcon: {
    width: 20,
    height: 20,
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  btn: {
    width:'90%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: Color.primary, 
    borderRadius: 6,
  },
  delete: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign:"center"
  },
});

export default ImageSelectModal;
