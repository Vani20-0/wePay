import React, { useEffect } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  interpolate,
  Easing,
} from 'react-native-reanimated';

export default function SplashScreen() {
  // shared values
  const rotation = useSharedValue(0);
  const morph = useSharedValue(1); // 1 = ring, 0 = box
  const logoScale = useSharedValue(0.85);
  const logoOpacity = useSharedValue(0);

  useEffect(() => {
    // 1. subtle loader rotation
    rotation.value = withTiming(360, {
      duration: 1200,
      easing: Easing.linear,
    });

    // 2. ring → box (slower & smoother)
    morph.value = withDelay(
      900,
      withTiming(0, {
        duration: 600,
        easing: Easing.out(Easing.exp),
      })
    );

    // 3. logo fade & scale in
    logoOpacity.value = withDelay(
      1200,
      withTiming(1, { duration: 500 })
    );

    logoScale.value = withDelay(
      1200,
      withTiming(1, {
        duration: 600,
        easing: Easing.out(Easing.cubic),
      })
    );
  }, []);

  // loader morph animation
  const loaderStyle = useAnimatedStyle(() => {
    return {
      width: interpolate(morph.value, [0, 1], [160, 60]),
      height: 60,
      borderRadius: interpolate(morph.value, [0, 1], [16, 30]),
      borderWidth: morph.value > 0.5 ? 5 : 0,
      borderColor: '#2EE6A6',
      borderTopColor: 'transparent',
      backgroundColor: morph.value > 0.5 ? 'transparent' : '#2EE6A6',
      justifyContent: 'center',
      alignItems: 'center',
      transform: [
        { rotate: `${rotation.value}deg` },
      ],
    };
  });

  // logo animation
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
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
    width: 180,
    height: 60,
  },
});
