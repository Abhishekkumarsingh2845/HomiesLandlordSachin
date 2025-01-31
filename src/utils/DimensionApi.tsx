import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');
 const BOTTOM_PADDING_SPACE  = Platform.OS == 'android' ? 15 : 30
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

export { ScreenDimensions ,BOTTOM_PADDING_SPACE};
