import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import {
  ForgotPasswordsendOtp,
  ForgotPasswordverifyOtp,
} from '../utils/apicall';

type OnboardNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'ForgotPassword'
>;

export default function ForgotPassword() {
  const navigation = useNavigation<OnboardNavProp>();

  const numInputs = 4;

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState<string[]>(Array(numInputs).fill(''));
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const inputs = useRef<Array<TextInput | null>>([]);
  console.log('EMAIL:', email);
  
  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert('Error', 'Email is required');
      return;
    }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    try {
      await ForgotPasswordsendOtp(email);
      Alert.alert('OTP Sent', 'Check your email for OTP');
      setOtpSent(true);
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.response?.data?.msg || 'Failed to send OTP',
      );
    }
  };

  
  const handleVerifyOtp = async () => {
    const enteredOtp = otp.join('');

    if (enteredOtp.length !== numInputs) {
      Alert.alert('Invalid OTP', 'Please enter the complete OTP');
      return;
    }

    if (!password) {
      Alert.alert('Error', 'Password is required');
      return;
    }

    try {
      await ForgotPasswordverifyOtp(email, enteredOtp, password);

      Alert.alert('Success', 'Password reset successful', [
        {
          text: 'OK',
          onPress: () =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            }),
        },
      ]);
    } catch (error: any) {
      Alert.alert(
        'Error',
        error?.response?.data?.msg || 'OTP verification failed',
      );
    }
  };

 
  const handleChange = (text: string, index: number) => {
    if (!/^\d?$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < numInputs - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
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
    <ScrollView style={s`flex-1 bg-white`}>
      <View style={s`px-4 pt-5`}>
        {/* Header */}
        <View style={s`flex-row items-center justify-between`}>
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

        {/* Title */}
        <Text style={s`text-2xl font-bold text-gray-900 mb-2`}>
          Reset your password
        </Text>
        <Text style={s`text-sm text-gray-500 mb-6`}>
          Access your account to send, receive, and manage payments effortlessly.
        </Text>

        {/* Email */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>
          Email
        </Text>
        <View style={s`bg-gray-100 rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`text-sm text-gray-900`}
            placeholder="name@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* send otp */}
        {!otpSent && (
          <TouchableOpacity
            style={s`bg-[#17B897] rounded-lg py-3 mb-8`}
            onPress={handleForgotPassword}
          >
            <Text style={s`text-white text-center font-semibold text-lg`}>
              Send OTP
            </Text>
          </TouchableOpacity>
        )}

        {/* OTP  with new password */}
        {otpSent && (
          <>
            {/* OTP */}
            <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>
              Enter OTP
            </Text>
            <View style={s`w-full mb-3 px-4 py-3`}>
               <View style={s`flex-row justify-between`}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={ref => (inputs.current[index] = ref)}
                  style={s`w-16 h-16 rounded-full text-center text-2xl bg-gray-100 text-black`}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={text => handleChange(text, index)}
                  onKeyPress={e => handleKeyPress(e, index)}
                />
              ))}
            </View>
            </View>
           
            {/* Password */}
            <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>
              New Password
            </Text>
            <View
              style={s`flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-6`}
            >
              <TextInput
                style={s`flex-1 text-sm text-gray-900`}
                placeholder="*******"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Text style={s`text-green-600 text-lg`}>
                  {showPassword ? '👁' : '👁‍🗨'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* VERIFY */}
            <TouchableOpacity
              style={s`bg-[#17B897] rounded-lg py-3 mb-8`}
              onPress={handleVerifyOtp}
            >
              <Text style={s`text-white text-center font-semibold text-lg`}>
                Verify & Reset Password
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
}
