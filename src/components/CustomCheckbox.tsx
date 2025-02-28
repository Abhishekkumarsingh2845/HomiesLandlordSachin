import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Color } from '../utils/colors';
import { Img } from '../utils/ImagePath';

interface CheckboxOption {
  label: string;
  value: string;
}

interface CustomCheckboxProps {
  options: CheckboxOption[];
  selectedValues: string[];
  onChange: (selectedValues: string[]) => void;
  type: string,
  fliteredAminities: string[]
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ options, onChange,fliteredAminities }) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(fliteredAminities || []);

console.log("fliteredAminities",fliteredAminities);

  useEffect(() => {
    if (fliteredAminities?.length > 0) {
      setSelectedValues(fliteredAminities)
    }
  }, [fliteredAminities])


  const handleCheckboxChange = (value: string) => {
    const newSelectedValues = selectedValues.includes(value)
      ? selectedValues.filter(item => item !== value)
      : [...selectedValues, value];

    setSelectedValues(newSelectedValues);
    onChange(newSelectedValues);
  };

  return (
    <View style={styles.checkboxContainer}>
      {options?.map(option => (
        <TouchableOpacity
          key={option.value}
          style={styles.checkboxWrapper}
          onPress={() => handleCheckboxChange(option.value)}>
          <View
            style={[
              styles.checkbox,

            ]}>
            {selectedValues?.includes(option?.value) && (
              <Image source={Img.check} style={styles.checkImg} />
            )}
          </View>
          <Text style={styles.checkboxLabel}>{option?.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems:"center",
    // justifyContent: 'center',
    width: '90%',
    flexWrap:"wrap",
    // paddingHorizontal: 10,
  },
  checkboxWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"space-around"
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 0,
    borderRadius: 4,
    borderColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: Color.white
  },
  checkboxSelected: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  checkboxTick: {
    width: 12,
    height: 12,
    borderRadius: 2,
    backgroundColor: 'white',
  },
  checkboxLabel: {
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '500',
    letterSpacing: 0.1,
    color: '#101010'
  },
  checkImg: {
    width: 30,
    height: 30,
    resizeMode: "contain"
  }
});

export default CustomCheckbox;
