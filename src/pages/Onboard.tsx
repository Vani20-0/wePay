import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Dimensions, Image, Alert } from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import StatusBar from '../components/statusbar';
import {sendOtp} from '../utils/apicall';

type OnboardNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Onboard'
>;


export default function Onboard() {

  const navigation = useNavigation<OnboardNavProp>();

  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleConfirmPasswordChange = (text) => {
    setConfirmPassword(text);
    setPasswordsMatch(text === password || text === '');
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (confirmPassword !== '') {
      setPasswordsMatch(text === confirmPassword);
    }
  };
   
  const handleContinue = async () => {
    if (!isFormValid()) return;

  try {
    const response = await sendOtp(phoneNumber);

    if (!response.data.success) {
      Alert.alert('Error', response.data.message || 'Failed to send OTP');
      return; // Stop if failed
    }

    // Navigate only if OTP successfully sent
    navigation.navigate('OTP', {
      phoneNumber,
      formData: { email, password },
    });

  } catch (error: any) {
    Alert.alert('Error', error.message || 'Failed to send OTP');
  }
};


  const isFormValid = () => {
    return email && phoneNumber && password && confirmPassword && passwordsMatch && agreedToTerms;
  };

  return (
    <ScrollView style={s`flex-1 bg-white`}>
      
      <View style={s`px-4 pt-5`}>
        {/* Header with Back Button and Logo */}
        <View style={s`flex-row items-center justify-between `}>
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
        <StatusBar currentBar={1} totalBars={3} currentStep={1} totalSteps={2}/>
  
        {/* Title and Subtitle */}
        <Text style={s`text-2xl font-bold text-gray-900 mb-1`}>
          Create your account
        </Text>
        <Text style={s`text-sm text-gray-500 mb-6`}>
          User-friendly solutions. Join us now to unlock a brighter online journey.
        </Text>

        {/* Email Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Email</Text>
        <View style={s`flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="name@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Phone Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Phone</Text>
        <View style={s`flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="+977 900000000"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />
        </View>

        {/* Password Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Password</Text>
        <View style={s`flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="*******"
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={s`text-green-600 text-lg`}>{showPassword ? '👁' : '👁‍🗨'}</Text>
          </TouchableOpacity>
        </View>
    

        {/* Confirm Password Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Confirm Password</Text>
        <View style={s`flex-row items-center rounded-2xl ${passwordsMatch ? 'bg-gray-100' : 'bg-red-50'} rounded-lg px-3 py-2 mb-1`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="*******"
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
            secureTextEntry={!showConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Text style={s`${passwordsMatch ? 'text-green-600' : 'text-red-500'} text-lg`}>
              {showConfirmPassword ? '👁' : '👁‍🗨'}
            </Text>
          </TouchableOpacity>
        </View>
        {!passwordsMatch && confirmPassword !== '' && (
          <Text style={s`text-red-500 text-xs mb-4`}>Passwords do not match</Text>
        )}
        {passwordsMatch && confirmPassword !== '' && (
          <Text style={s`text-green-600 text-xs mb-4`}>Passwords match!</Text>
        )}

        {/* Terms Checkbox */}
        <TouchableOpacity 
          style={s`flex-row items-start mb-6 mt-4`}
          onPress={() => setAgreedToTerms(!agreedToTerms)}
        >
          <View style={s`w-5 h-5 border-2 ${agreedToTerms ? 'bg-[#5DB9A0] border-[#5DB9A0]' : 'border-gray-300'} rounded mr-2.5 items-center justify-center mt-0.5`}>
            {agreedToTerms && <Text style={s`text-white text-xs font-bold`}>✓</Text>}
          </View>
          <Text style={s`flex-1 text-gray-600 text-md`}>
            I certify that I am 18 years of age or older, and I agree to the{' '}
            <Text style={s`text-green-600 font-semibold`}>User Agreement</Text>
            {' '}and{' '}
            <Text style={s`text-green-600 font-semibold`}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        {/* Continue Button */}
        <TouchableOpacity 
          style={s`${isFormValid() ? 'bg-[#17B897]' : 'bg-gray-300'} rounded-lg py-3 mb-8`}
          disabled={!isFormValid()}
          onPress={handleContinue}
        >
          <Text style={s`text-white text-center font-semibold text-lg`}>
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}