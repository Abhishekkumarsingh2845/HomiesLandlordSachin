// import LottieView from "lottie-react-native";
import React, { Component } from "react";
import { View, Text, TouchableOpacity } from "react-native";
// import { moderateScale, scale } from "react-native-size-matters";
// import { colorConstant, fontConstant } from "./constant";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  componentDidCatch(error) {
    this.setState({ hasError: true, error });
  }

  render() {
    if (this.state.hasError) {
      // You can customize the error screen here.
      return (
        <View style={{ flex: 1, backgroundColor: "#FFFF",alignItems:'center',justifyContent:'center' }}>
          <Text>Something went wrong.</Text>
          {/* <LottieView
            source={require("../asset/gif/location.json")}
            style={{
              width: moderateScale(200),
              height: moderateScale(200),
            }}
            autoPlay={true}
          /> */}
          <Text>{this.state.error.toString()}</Text>
        </View>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;