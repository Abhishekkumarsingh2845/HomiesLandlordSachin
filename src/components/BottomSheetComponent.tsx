import React, { Children, useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet'; // Importing RBSheet

const BottomSheetComponent: React.FC = () => {
  const bottomSheetRef = useRef<RBSheet>(null); // Fix the ref typing
  const [menu, setMenu] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [tillDate, setTillDate] = useState('');

  const openBottomSheet = () => {
    if (bottomSheetRef.current) {
      bottomSheetRef.current.open(); // Open the bottom sheet
    }
  };

  const saveHandler = () => {
    // Add your save logic here
    console.log('Saved!', { menu, fromDate, tillDate });
    if (bottomSheetRef.current) {
      bottomSheetRef.current.close(); // Close the bottom sheet
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.openButton} onPress={openBottomSheet}>
        <Text style={styles.buttonText}>Open Bottom Sheet</Text>
      </TouchableOpacity>

      <RBSheet
        ref={bottomSheetRef}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={400}
        customStyles={{
          container: {
            padding: 20,
          },
        }}
      >
        {Children}
       
      </RBSheet>
    </View>
  );
};

// Define styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  openButton: {
    backgroundColor: '#FF7F00',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
    marginBottom: 15,
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateInputContainer: {
    width: '48%',
  },
  saveButton: {
    backgroundColor: '#FF7F00',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default BottomSheetComponent;
