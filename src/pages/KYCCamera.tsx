import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import s from 'twrnc';

export default function KYCCamera() {
  const navigation = useNavigation();
  const camera = useRef<Camera>(null);
  
  // Updated for Vision Camera v3/v4
  const device = useCameraDevice('front');

  const [timer, setTimer] = useState(3);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    // Only start counting if device is loaded
    if (device && !isCounting) {
      setIsCounting(true);
    }
  }, [device]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCounting && timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    } else if (isCounting && timer === 0) {
      takePhoto();
    }
    return () => clearInterval(interval);
  }, [isCounting, timer]);

  const takePhoto = async () => {
    if (camera.current) {
      try {
        const photo = await camera.current.takePhoto();
        console.log('Photo captured:', photo.path);
        // You can navigate to a preview screen here
        // navigation.navigate('KYCPreview', { path: photo.path });
      } catch (error) {
        console.error("Failed to take photo:", error);
      }
    }
  };

  if (!device) return <View style={s`flex-1 bg-black`} />; 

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

      {/* Camera view */}
      <View style={s`flex-1 justify-center items-center`}>
        <View style={s`w-72 h-72 rounded-full overflow-hidden border-4 border-gray-300`}>
          <Camera
            ref={camera}
            style={s`flex-1`}
            device={device}
            isActive={true}
            photo={true}
          />
        </View>

        <View style={s`mt-8 items-center`}>
          <View style={s`w-20 h-20 rounded-full border-4 border-black justify-center items-center`}>
            <Text style={s`text-xl font-bold text-black`}>{timer}</Text>
          </View>
          {isCounting && <Text style={s`mt-4 text-gray-500`}>Hold still...</Text>}
        </View>
      </View>
    </View>
  );
}