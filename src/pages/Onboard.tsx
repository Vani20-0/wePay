import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import StatusBar from '../components/statusbar';
import { sendOtp } from '../utils/apicall';
import {isValidEmail,isValidPhoneNumber} from '../utils/validation';

type OnboardNavProp = NativeStackNavigationProp<RootStackParamList, 'Onboard'>;

export default function Onboard() {
  const navigation = useNavigation<OnboardNavProp>();

  // THEME TOGGLE
  const [darkToggle, setDarkToggle] = useState(false);

  // theme palettes (index 0 = light, 1 = dark)
  const themes = [
    {
      screenBg: 'bg-[#F9FAFB]',
      textPrimary: 'text-gray-900',
      textSecondary: 'text-gray-600',
      inputBg: 'bg-gray-100',
      errorBg: 'bg-red-50',
      checkboxBorder: 'border-gray-300',
      buttonEnabled: 'bg-[#17B897]',
      buttonDisabled: 'bg-gray-300',
    },
    {
      screenBg: 'bg-[#121212]',
      textPrimary: 'text-gray-100',
      textSecondary: 'text-gray-400',
      inputBg: 'bg-slate-800',
      errorBg: 'bg-red-950',
      checkboxBorder: 'border-gray-500',
      buttonEnabled: 'bg-[#17B897]',
      buttonDisabled: 'bg-slate-700',
    },
  ];

  const currentTheme = darkToggle ? themes[1] : themes[0];

  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleConfirmPasswordChange = (text: string) => {
    setConfirmPassword(text);
    setPasswordsMatch(text === password || text === '');
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (confirmPassword !== '') {
      setPasswordsMatch(text === confirmPassword);
    }
  };

  const isFormValid = () => {
    return email && phoneNumber && password && confirmPassword && passwordsMatch && agreedToTerms;
  };

  const handleContinue = async () => {
    if (!isFormValid()) return;
  
    // Validate email format
    if (!isValidEmail(email)) {
      return;
    }

    // Validate phone number format
    if (!isValidPhoneNumber(phoneNumber)) {
      return;
    }
    
    try {
      const response = await sendOtp(phoneNumber);

      if (!response.data.success) {
        Alert.alert('Error', response.data.message || 'Failed to send OTP');
        return;
      }

      navigation.navigate('OTP', {
        phoneNumber,
        formData: { email, password },
      });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send OTP');
    }
  };

  return (
    <ScrollView style={s`flex-1 ${currentTheme.screenBg}`}>
      <View style={s`px-4`}>
        {/* Header with Back Button, Logo, and Theme Toggle */}
        <View style={s`flex-row items-center justify-between`}>
          <TouchableOpacity
            style={s`w-8 h-12 items-center justify-center`}
            onPress={() => navigation.goBack()}
          >
            <Text style={s`text-3xl ${currentTheme.textSecondary}`}>‹</Text>
          </TouchableOpacity>

          <View style={s`items-center`}>
            <Image
              source={require('../assets/wepay.png')}
              style={{ width: 150, height: 100, resizeMode: 'contain' }}
            />
          </View>

          {/* Dark / Light toggle button */}
          <TouchableOpacity
            style={s`w-8 h-8 rounded-full items-center justify-center ${currentTheme.inputBg}`}
            onPress={() => setDarkToggle(!darkToggle)}
          >
            <Text style={s`${currentTheme.textPrimary} text-lg`}>{darkToggle ? '🌙' : '☀️'}</Text>
          </TouchableOpacity>
        </View>

        <StatusBar currentBar={1} totalBars={3} currentStep={1} totalSteps={2} />

        {/* Title and Subtitle */}
        <Text style={s`text-2xl font-bold ${currentTheme.textPrimary} mb-1`}>
          Create your account
        </Text>
        <Text style={s`text-sm ${currentTheme.textSecondary} mb-6`}>
          User-friendly solutions. Join us now to unlock a brighter online journey.
        </Text>

        {/* Email Input */}
        <Text style={s`text-sm ${currentTheme.textPrimary} font-semibold mb-1.5`}>Email</Text>
        <View style={s`flex-row items-center ${currentTheme.inputBg} rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm ${currentTheme.textPrimary}`}
            placeholder="name@example.com"
            placeholderTextColor={darkToggle ? '#9CA3AF' : '#6B7280'}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Phone Input */}
        <Text style={s`text-sm ${currentTheme.textPrimary} font-semibold mb-1.5`}>Phone</Text>
        <View style={s`flex-row items-center ${currentTheme.inputBg} rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm ${currentTheme.textPrimary}`}
            placeholder="+977 900000000"
            placeholderTextColor={darkToggle ? '#9CA3AF' : '#6B7280'}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
          />
        </View>

        {/* Password Input */}
        <Text style={s`text-sm ${currentTheme.textPrimary} font-semibold mb-1.5`}>Password</Text>
        <View style={s`flex-row items-center ${currentTheme.inputBg} rounded-2xl px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm ${currentTheme.textPrimary}`}
            placeholder="*******"
            placeholderTextColor={darkToggle ? '#9CA3AF' : '#6B7280'}
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={s`text-green-600 text-lg`}>{showPassword ? '👁' : '👁‍🗨'}</Text>
          </TouchableOpacity>
        </View>

        {/* Confirm Password Input */}
        <Text style={s`text-sm ${currentTheme.textPrimary} font-semibold mb-1.5`}>
          Confirm Password
        </Text>
        <View
          style={s`flex-row items-center rounded-2xl ${
            passwordsMatch ? currentTheme.inputBg : currentTheme.errorBg
          } px-3 py-2 mb-1`}
        >
          <TextInput
            style={s`flex-1 text-sm ${currentTheme.textPrimary}`}
            placeholder="*******"
            placeholderTextColor={darkToggle ? '#9CA3AF' : '#6B7280'}
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
            secureTextEntry={!showConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Text
              style={s`${
                passwordsMatch ? 'text-green-600' : 'text-red-500'
              } text-lg`}
            >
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
          <View
            style={s`w-5 h-5 border-2 ${
              agreedToTerms ? 'bg-[#5DB9A0] border-[#5DB9A0]' : currentTheme.checkboxBorder
            } rounded mr-2.5 items-center justify-center mt-0.5`}
          >
            {agreedToTerms && <Text style={s`text-white text-xs font-bold`}>✓</Text>}
          </View>
          <Text style={s`flex-1 ${currentTheme.textSecondary} text-md`}>
            I certify that I am 18 years of age or older, and I agree to the{' '}
            <Text style={s`text-green-600 font-semibold`}>User Agreement</Text> and{' '}
            <Text style={s`text-green-600 font-semibold`}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        {/* Continue Button */}
        <TouchableOpacity
          style={s`${
            isFormValid() ? currentTheme.buttonEnabled : currentTheme.buttonDisabled
          } rounded-lg py-3 mb-8`}
          disabled={!isFormValid()}
          onPress={handleContinue}
        >
          <Text style={s`text-white text-center font-semibold text-lg`}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
