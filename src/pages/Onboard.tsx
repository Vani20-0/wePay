import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import s from 'twrnc';

const { width } = Dimensions.get('window');

export default function SignUpScreen() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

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

  const isFormValid = () => {
    return email && phone && password && confirmPassword && passwordsMatch && agreedToTerms;
  };

  return (
    <ScrollView style={s`flex-1 bg-white`}>
      <View style={s`px-4 pt-15`}>
        {/* Header with Back Button and Logo */}
        <View style={s`flex-row items-center justify-between mb-6`}>
          <TouchableOpacity style={s`w-8 h-8 items-center justify-center`}>
            <Text style={s`text-xl text-gray-700`}>‹</Text>
          </TouchableOpacity>
          
           <View style={s`items-center mt-8`}>
          <Image
            source={require('../assets/wepay.png')}
            style={{ width: 110, height: 110, resizeMode: 'contain' }}
          />
        </View>
          
          <View style={s`w-8`} />
        </View>

        {/* Title and Subtitle */}
        <Text style={s`text-2xl font-bold text-gray-900 mb-1`}>
          Create your account
        </Text>
        <Text style={s`text-sm text-gray-500 mb-6`}>
          User-friendly solutions. Join us now to unlock a brighter online journey.
        </Text>

        {/* Email Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Email</Text>
        <View style={s`flex-row items-center border-2 border-green-600 rounded-lg px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="alexwilson21@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Phone Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Phone</Text>
        <View style={s`flex-row items-center border-2 border-green-600 rounded-lg px-3 py-2 mb-4`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="+8801839-713197"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        {/* Password Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Password</Text>
        <View style={s`flex-row items-center border-2 border-green-600 rounded-lg px-3 py-2 mb-1`}>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="****************"
            value={password}
            onChangeText={handlePasswordChange}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={s`text-green-600 text-xs`}>{showPassword ? '👁' : '👁‍🗨'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={s`text-green-600 text-xs mb-4`}>Looks Nice</Text>

        {/* Confirm Password Input */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Confirm Password</Text>
        <View style={s`flex-row items-center border-2 ${passwordsMatch ? 'border-green-600' : 'border-red-500'} rounded-lg px-3 py-2 mb-1`}>
          <Text style={s`text-gray-400 mr-2 text-sm`}>🔒</Text>
          <TextInput
            style={s`flex-1 text-sm text-gray-900`}
            placeholder="****************"
            value={confirmPassword}
            onChangeText={handleConfirmPasswordChange}
            secureTextEntry={!showConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Text style={s`${passwordsMatch ? 'text-green-600' : 'text-red-500'} text-xs`}>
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
          style={s`flex-row items-start mb-6`}
          onPress={() => setAgreedToTerms(!agreedToTerms)}
        >
          <View style={s`w-5 h-5 border-2 ${agreedToTerms ? 'bg-green-600 border-green-600' : 'border-gray-300'} rounded mr-2.5 items-center justify-center mt-0.5`}>
            {agreedToTerms && <Text style={s`text-white text-xs font-bold`}>✓</Text>}
          </View>
          <Text style={s`flex-1 text-gray-600 text-xs`}>
            I certify that I am 18 years of age or older, and I agree to the{' '}
            <Text style={s`text-green-600 font-semibold`}>User Agreement</Text>
            {' '}and{' '}
            <Text style={s`text-green-600 font-semibold`}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        {/* Continue Button */}
        <TouchableOpacity 
          style={s`${isFormValid() ? 'bg-green-700' : 'bg-gray-300'} rounded-lg py-3 mb-8`}
          disabled={!isFormValid()}
        >
          <Text style={s`text-white text-center font-semibold text-base`}>
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}