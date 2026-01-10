import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  Linking
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Camera } from 'react-native-vision-camera';
import s from 'twrnc';
import { RootStackParamList } from './MainStack';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'KYCIntro'>;

export default function KYCIntro() {
  const navigation = useNavigation<NavProp>();

  const requestCameraAndOpen = async () => {
    // In Vision Camera v3+, status is 'granted', 'denied', 'restricted', or 'not-determined'
    const status = Camera.getCameraPermissionStatus();

    if (status === 'granted') {
      navigation.navigate('KYCCamera');
      return;
    }

    if (status === 'not-determined') {
      const newStatus = await Camera.requestCameraPermission();
      if (newStatus === 'granted') {
        navigation.navigate('KYCCamera');
        return;
      }
    }

    // If denied or restricted, show alert with option to go to Settings
    Alert.alert(
      'Camera Permission Required',
      'Please allow camera access in your settings to verify your identity.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ]
    );
  };

  return (
    <View style={s`flex-1 bg-white px-6 pt-10`}>
      {/* Header */}
      <View style={s`flex-row items-center justify-between mb-6`}>
        <TouchableOpacity
          style={s`w-8 h-12 items-center justify-center`}
          onPress={() => navigation.goBack()}
        >
          <Text style={s`text-3xl text-gray-700`}>‹</Text>
        </TouchableOpacity>

        <Image
          source={require('../assets/wepay.png')}
          style={{ width: 150, height: 135, resizeMode: 'contain' }}
        />

        <View style={s`w-8`} />
      </View>

      {/* Content */}
      <View style={s`flex-1 justify-center`}>
        <View style={s`items-center mb-8`}>
          <Image 
            source={require('../assets/kyc.png')} 
            style={{ width: 80, height: 80 }}
          />
        </View>

        <Text style={s`text-xl font-bold text-center mb-6`}>
          Identity Verification
        </Text>

        <View style={s`bg-gray-100 rounded-xl p-5`}>
          <Text style={s`mb-3 text-gray-700`}>• Make sure your whole face is visible</Text>
          <Text style={s`mb-3 text-gray-700`}>• Remove glasses, masks or hats</Text>
          <Text style={s`mb-3 text-gray-700`}>• Stand in front of a light background</Text>
          <Text style={s`mb-3 text-gray-700`}>• Look straight into the camera</Text>
          <Text style={s`mb-3 text-gray-700`}>• Avoid shadows or backlight</Text>
        </View>

        <TouchableOpacity
          onPress={requestCameraAndOpen}
          style={s`mt-10 bg-black py-4 rounded-xl`}
        >
          <Text style={s`text-white text-center text-lg`}>I'm Ready</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}