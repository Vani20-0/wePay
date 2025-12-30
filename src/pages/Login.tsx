import React, { useState } from 'react';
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
import { login } from '../utils/apicall';
import EncryptedStorage from 'react-native-encrypted-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

type OnboardNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

export default function Login() {
  const navigation = useNavigation<OnboardNavProp>();

  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isFormValid = () => {
    return (
      password &&
      (loginMethod === 'email' ? email : phone)
    );
  };

  const handleLogin = async () => {
    try{
      // Determine which identifier to use based on login method
      const identifier = loginMethod === 'email' ? email : phone;
    
      if (!identifier || !password) {
        Alert.alert('Error', 'Please fill in all fields');
        return;
      }

      // Validate email format if using email
      if (loginMethod === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
         Alert.alert('Error', 'Please enter a valid email address');
         return;
        }
      }

      // Validate phone format if using phone
      if (loginMethod === 'phone') {
        // Remove any non-digit characters
        const cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.length < 10 || cleanPhone.length > 10) {
          Alert.alert('Error', 'Please enter a valid phone number');
          return;
        }
      }

      const response = await login(identifier,password);
      console.log(response.data);
      if (!response.data.success) {
                Alert.alert(
                  'Verification failed',
                   response.data.message || 'Login failed',
                );
                return;
            }
      //Successful verification
      const {token,user,redirect} = response.data;
      await EncryptedStorage.setItem('authToken', token);
      await EncryptedStorage.setItem('user', JSON.stringify(user));

      await AsyncStorage.setItem('status', 'LoginSuccess');
      if (redirect === 'home') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      }
    }catch(error:any){
      Alert.alert(
              'Error',
              error?.response?.data?.message ||
                error.message ||
                'Failed login. Please try again.',
            );
            return;
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  }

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
          Login to your account
        </Text>
        <Text style={s`text-sm text-gray-500 mb-6`}>
          Access your account to send, receive, and manage payments effortlessly.
        </Text>

        {/* Login Method Switch */}
        <View style={s`flex-row mb-6`}>
          {['email', 'phone'].map(method => (
            <TouchableOpacity
              key={method}
              style={s`flex-1 items-center`}
              onPress={() => setLoginMethod(method as 'email' | 'phone')}
            >
              <Text
                style={s.style(
                  'text-sm font-semibold mb-2',
                  loginMethod === method
                    ? 'text-[#17B897]'
                    : 'text-gray-400'
                )}
              >
                {method === 'email' ? 'Email' : 'Phone'}
              </Text>

              {/* Glowing Indicator */}
              <View
                style={[
                  s`h-0.5 w-full rounded-full`,
                  loginMethod === method
                    ? { backgroundColor: '#17B897', shadowColor: '#17B897', shadowOpacity: 0.6, shadowRadius: 6 }
                    : s`bg-transparent`,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Conditional Input */}
        {loginMethod === 'email' ? (
          <>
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
          </>
        ) : (
          <>
            <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>
              Phone
            </Text>
            <View style={s`bg-gray-100 rounded-2xl px-3 py-2 mb-4`}>
              <TextInput
                style={s`text-sm text-gray-900`}
                placeholder="+977 900000000"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
          </>
        )}

        {/* Password */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>
          Password / MPIN
        </Text>
        <View style={s`flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-6`}>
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

        {/* Continue */}
        <TouchableOpacity
          style={s`${isFormValid() ? 'bg-[#17B897]' : 'bg-gray-300'} rounded-lg py-3 mb-8`}
          disabled={!isFormValid()}
          onPress={handleLogin}
        >
          <Text style={s`text-white text-center font-semibold text-lg`}>
            Continue
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleForgotPassword}>
            <Text style={s`text-center text-gray-600 mt-6`}>
              Forgot Password?
            </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}
