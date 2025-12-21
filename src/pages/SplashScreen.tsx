import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  interpolate,
  Easing,
} from 'react-native-reanimated';

export default function SplashScreen() {
  // Shared values (run on UI thread)
  const rotation = useSharedValue(0);
  const morph = useSharedValue(1); // 1 = circle, 0 = rectangle
  const boxShiftX = useSharedValue(0);
  const payOpacity = useSharedValue(0);
  const weOpacity = useSharedValue(0);
  
  useEffect(() => {
    // Step 1: Rotate loader (0-1000ms)
    rotation.value = withTiming(360, {
      duration: 1000,
      easing: Easing.linear,
    });
    
    // Step 2: Morph to rectangle (1000-1500ms)
    morph.value = withDelay(
      1000,
      withTiming(0, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      })
    );
    
    // Step 3: Shift rectangle to right (1500-2000ms)
    boxShiftX.value = withDelay(
      1500,
      withTiming(40, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      })
    );
    
    // Step 4: Show "pay" text (2000ms)
    payOpacity.value = withDelay(
      2000,
      withTiming(1, {
        duration: 300,
      })
    );
    
    // Step 5: Show "we" text (2000ms)
    weOpacity.value = withDelay(
      2000,
      withTiming(1, {
        duration: 300,
      })
    );
  }, []);
  
  // Animated styles
  const boxStyle = useAnimatedStyle(() => {
    return {
      borderRadius: interpolate(morph.value, [0, 1], [12, 50]),
      width: interpolate(morph.value, [0, 1], [80, 100]),
      height: interpolate(morph.value, [0, 1], [60, 100]),
      transform: [
        { rotate: `${rotation.value}deg` },
        { translateX: boxShiftX.value },
      ],
    };
  });
  
  const payTextStyle = useAnimatedStyle(() => {
    return {
      opacity: payOpacity.value,
    };
  });
  
  const weTextStyle = useAnimatedStyle(() => {
    return {
      opacity: weOpacity.value,
    };
  });
  
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Animated.View style={[styles.box, boxStyle]}>
          <Animated.Text style={[styles.payText, payTextStyle]}>
            pay
          </Animated.Text>
        </Animated.View>
        <Animated.Text style={[styles.weText, weTextStyle]}>we</Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // white background
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  box: {
    backgroundColor: '#2EE6A6', // fintech accent
    justifyContent: 'center',
    alignItems: 'center',
  },
  payText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  weText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0B1C2D',
    letterSpacing: -0.5,
    marginLeft: 8,
  },
});