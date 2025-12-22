import React, { useEffect } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';

type SplashNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'SplashScreen'
>;

export default function SplashScreen() {
  const navigation = useNavigation<SplashNavProp>();

  // shared values
  const rotation = useSharedValue(0);
  const loaderOpacity = useSharedValue(1);

  const logoScale = useSharedValue(0.85);
  const logoOpacity = useSharedValue(0);
  const logoTranslateY = useSharedValue(10);

  useEffect(() => {
    // 1️⃣ Rotate loader once
    rotation.value = withTiming(360, {
      duration: 1200,
      easing: Easing.linear,
    });

    // 2️⃣ Logo fade + scale + lift
    logoOpacity.value = withDelay(
      900,
      withTiming(1, { duration: 500 })
    );

    logoScale.value = withDelay(
      900,
      withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      })
    );

    logoTranslateY.value = withDelay(
      900,
      withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      })
    );

    // 3️⃣ Fade out loader
    loaderOpacity.value = withDelay(
      1100,
      withTiming(0, { duration: 600 })
    );

    // 4️⃣ Navigate to next screen
    const timeout = setTimeout(() => {
      navigation.replace('Onboard');
    }, 4000);

    return () => clearTimeout(timeout);
  }, []);

  // loader animation
  const loaderStyle = useAnimatedStyle(() => ({
    opacity: loaderOpacity.value,
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 5,
    borderColor: '#2EE6A6',
    borderTopColor: 'transparent',
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  // logo animation
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { scale: logoScale.value },
      { translateY: logoTranslateY.value },
    ],
  }));

  return (
    <View style={styles.container}>
      {/* Loader */}
      <Animated.View style={loaderStyle} />

      {/* Logo */}
      <Animated.View style={[styles.logoWrapper, logoStyle]}>
        <Image
          source={require('../assets/wepay.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoWrapper: {
    position: 'absolute',
  },
  logo: {
    width: 240,
    height: 90,
  },
});
