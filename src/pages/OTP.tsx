import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Alert,
} from 'react-native';
import s from 'twrnc';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from './MainStack';
import {sendOtp, verifyOtp} from '../utils/apicall';
import StatusBar from '../components/statusbar';
import { RouteProp } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import EncryptedStorage from 'react-native-encrypted-storage';

type OTPNavProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;
type OTPRouteProp = RouteProp<RootStackParamList, 'OTP'>;

export default function OTP({route}: ({route: OTPRouteProp})) {
  const navigation = useNavigation<OTPNavProp>();
  const { phoneNumber, formData } = route.params;
  console.log('Phone Number from route params:', phoneNumber);
  console.log('Form Data from route params:', formData.email);
  const numInputs = 4;
  const [otp, setOtp] = useState(Array(numInputs).fill(''));
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleContinue = async () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length < 4) {
      Alert.alert('Invalid OTP', 'Please enter the complete 4-digit OTP');
      return;
    }
    try {
      const response = await verifyOtp(phoneNumber, enteredOtp);
      console.log(response.data);

      if (!response.data.success) {
          Alert.alert(
            'Verification failed',
             response.data.message || 'Invalid OTP',
          );
          return;
      }
      //Successful verification
      const {token,user,redirect} = response.data;
      await EncryptedStorage.setItem('accessToken', token);
      await EncryptedStorage.setItem('user', JSON.stringify(user));
      console.log(token, user, redirect);
      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(user));
      await AsyncStorage.setItem('status', 'otpdone');
      if (redirect === 'login') {
        await AsyncStorage.setItem('status', 'profileComplete');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login', params: { token } }],
        });
      } else {
        navigation.navigate('PersonalDetails', {
          ...formData,
          token
        });
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          error.message ||
          'Failed to verify OTP. Please try again.',
      );
      return;
    }
    // navigation.navigate('Complete1'); 
  };

  const handleResend =async () => {
    try {
      const response = await sendOtp(phoneNumber);
      if (response.data.success) {
        Alert.alert('Success', 'OTP resent successfully');
      } else {
        Alert.alert('Failed', response.data.message || 'Could not resend OTP');
      }
    } catch {
      Alert.alert('Error', 'Failed to connect to server');
    }
  };

  const handleChange = (text: string, index: number) => {
    if (/^\d$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (index < numInputs - 1) {
        inputs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyPress = (
    {nativeEvent}: {nativeEvent: any},
    index: number,
  ) => {
    if (nativeEvent.key === 'Backspace') {
      if (otp[index] === '' && index > 0) {
        inputs.current[index - 1]?.focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  return (
    <SafeAreaView style={s`flex-1 bg-white`}>
      <View style={s` px-4 pt-5 `}>
        <View style={s`flex-row items-center justify-between mb-6`}>
          <TouchableOpacity style={s`w-8 h-12 items-center justify-center`} onPress={() => navigation.goBack()}>
            <Text style={s`text-3xl text-gray-700`}>‹</Text>
          </TouchableOpacity>
          
           <View style={s`items-center`}>
          <Image
            source={require('../assets/wepay.png')}
            style={{ width: 150, height: 135, resizeMode: 'contain' }}
          />
        </View>
          <View style={s`w-8`} />
        </View>
        <StatusBar currentBar={1} totalBars={3} currentStep={2} totalSteps={2}/>
          

        <Text style={s`text-3xl font-bold text-black text-center mb-6`}>
          Verification Code
        </Text>

        <Text style={s`text-sm text-black text-center mb-2`}>
          Please enter the code we just sent to
        </Text>
        <Text style={s`text-sm text-black text-center text-bold mb-2`}>
          {phoneNumber}
        </Text>

        <View style={s`w-full mb-3 px-4 py-3`}>
          <View style={s`flex-row justify-between`}>
            {otp.map((value, index) => (
              <TextInput
                key={index}
                ref={ref => (inputs.current[index] = ref)}
                style={s`w-16 h-16 rounded-full text-center text-2xl bg-gray-100 text-black`}
                keyboardType="number-pad"
                maxLength={1}
                value={value}
                onChangeText={text => handleChange(text, index)}
                onKeyPress={e => handleKeyPress(e, index)}
              />
            ))}
          </View>
        </View>

        <Text style={s`text-sm text-black text-center mb-2`}>
          Didn't receive OTP?
        </Text>

        <Text
          style={[
            s`text-l text-center mb-4 font-bold`,
            {color: '#2F4468', textDecorationLine: 'underline'},
          ]}
          onPress={handleResend}>
          Resend Code
        </Text>

        <TouchableOpacity
          style={[
            s`w-full h-14 rounded-full items-center justify-center`,
            {backgroundColor: '#5DB9A0'},
          ]}
          onPress={handleContinue}>
          <Text style={s`text-white font-bold text-lg`}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
