import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

interface ScreenDimensionsType {
  screenWidth: number;
  screenHeight: number;
  isSmallDevice: boolean;
}

const ScreenDimensions: ScreenDimensionsType = {
  screenWidth: width,
  screenHeight: height,
  isSmallDevice: width < 360,
};

export { ScreenDimensions };
