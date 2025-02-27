import React from 'react';
import { TextInput, StyleSheet, TextInputProps, View, Image } from 'react-native';
import { Color } from '../utils/colors';
import { FontText } from '../utils/CustomFont';

interface TInputProps extends TextInputProps {
  placeholder: string;
  placeholderTextColor?: string,
  marginTop?: number,
  marginBottom?: number,
  showImage?: boolean;
  imageSource?: any;
  keyboardType?: string,
  returnKeyType?: string,
  onChangeText:(e : string) => void,
  value: any
}

const TInput: React.FC<TInputProps> = ({
  placeholder,
  placeholderTextColor,
  marginTop,
  marginBottom,
  showImage,
  keyboardType,
  imageSource,
  returnKeyType,
  maxLength,
  value,
  onChangeText,
  onSubmitEditing, ...rest }) => {
  return (
    <>
      <TextInput
        style={[styles.textInput, {
          marginBottom: marginBottom,
          marginTop: marginTop
        }]}
        placeholder={placeholder}
        keyboardType={keyboardType}
        returnKeyType={returnKeyType || 'done'} 
        onSubmitEditing={onSubmitEditing}
        maxLength={maxLength}
        onChangeText={onChangeText}
        value={value}
        {...rest}
      />
      {showImage && imageSource && (
        <View style={styles.iconContainer}>
          <Image source={imageSource} style={styles.image} />
        </View>
      )}
    </>

  );
};

const styles = StyleSheet.create({
  textInput: {
    backgroundColor: 'white',
    height: 50,
    borderColor: 'gray',
    borderWidth: 0,
    paddingLeft: 10,
    width: '95%',
    borderRadius: 6,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.1,
    fontWeight: "400",
    color: Color.clr73,
    fontFamily: FontText.light
  },
  iconContainer: {
    position: 'absolute',
    left: 10,
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 10
  },
  image: {
    width: 20,
    height: 20,
  },
});

export default TInput;
