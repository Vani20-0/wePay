import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Animated,
  Modal,
  Easing,
} from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import { login, loginbiometric } from '../utils/apicall';
import EncryptedStorage from 'react-native-encrypted-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';
import Ionicons from 'react-native-vector-icons/Ionicons';

type OnboardNavProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function Login() {
  const navigation = useNavigation<OnboardNavProp>();
  const rnBiometrics = new ReactNativeBiometrics();

  // Form states
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Biometric states
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);
  const [biometryType, setBiometryType] = useState('');

  // Modal states
  const [biometricModalVisible, setBiometricModalVisible] = useState(false);
  const [fingerBgColor, setFingerBgColor] = useState('#E0F5F2'); 
  const [fingerText, setFingerText] = useState('Confirm your fingerprint');
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    try {
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      if (available) {
        setIsBiometricAvailable(true);
        if (biometryType === BiometryTypes.FaceID) setBiometryType('Face ID');
        else if (biometryType === BiometryTypes.TouchID) setBiometryType('Touch ID');
        else setBiometryType('Fingerprint');
      }
    } catch (error) {
      console.log('Biometric check error:', error);
    }
  };

  const isFormValid = () => password && (loginMethod === 'email' ? email : phone);

  const handleLogin = async () => {
    try {
      const identifier = loginMethod === 'email' ? email : phone;
      if (!identifier || !password) return;

      const response = await login(identifier, password);
      if (!response.data.success) return;

      const { token, user, redirect } = response.data;
      await EncryptedStorage.setItem('authToken', token);
      await EncryptedStorage.setItem('user', JSON.stringify(user));
      await AsyncStorage.setItem('status', 'LoginSuccess');

      if (redirect === 'home') navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    } catch (error: any) {
      console.log(error);
    }
  };

 const showBiometricModal = () => {
  // Reset modal state
  setFingerBgColor('#E0F5F2');
  setFingerText(`Confirm your ${biometryType}`);
  setBiometricModalVisible(true);

  // 1. Start the UI animation
  Animated.timing(slideAnim, {
    toValue: 1,
    duration: 300,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  }).start(async () => {
    // 2. Trigger native prompt ONLY after UI animation completes
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: `Authenticate with ${biometryType}`,
      });

      if (!success) {
        closeBiometricModal();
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
        if (cleanPhone.length < 10) {
          Alert.alert('Error', 'Please enter a valid phone number');
          return;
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


  // Modal states
  const [biometricModalVisible, setBiometricModalVisible] = useState(false);
  const [fingerBgColor, setFingerBgColor] = useState('#E0F5F2'); 
  const [fingerText, setFingerText] = useState('Confirm your fingerprint');
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    checkBiometrics();
  }, []);

  const checkBiometrics = async () => {
    try {
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      if (available) {
        setIsBiometricAvailable(true);
        if (biometryType === BiometryTypes.FaceID) setBiometryType('Face ID');
        else if (biometryType === BiometryTypes.TouchID) setBiometryType('Touch ID');
        else setBiometryType('Fingerprint');
      }
    } catch (error) {
      console.log('Biometric check error:', error);
    }
  };

  const isFormValid = () => password && (loginMethod === 'email' ? email : phone);

  const handleLogin = async () => {
    try {
      const identifier = loginMethod === 'email' ? email : phone;
      if (!identifier || !password) return;

      const response = await login(identifier, password);
      if (!response.data.success) return;

      const { token, user, redirect } = response.data;
      await EncryptedStorage.setItem('authToken', token);
      await EncryptedStorage.setItem('user', JSON.stringify(user));
      await AsyncStorage.setItem('status', 'LoginSuccess');

      if (redirect === 'home') navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    } catch (error: any) {
      console.log(error);
    }
  };

 const showBiometricModal = () => {
  // Reset modal state
  setFingerBgColor('#E0F5F2');
  setFingerText(`Confirm your ${biometryType}`);
  setBiometricModalVisible(true);

  // 1. Start the UI animation
  Animated.timing(slideAnim, {
    toValue: 1,
    duration: 300,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  }).start(async () => {
    // 2. Trigger native prompt ONLY after UI animation completes
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: `Authenticate with ${biometryType}`,
      });

      if (!success) {
        closeBiometricModal();
        return;
      }

      const storedUser = await EncryptedStorage.getItem("user");

      if (!storedUser) {
        handleBiometricError("No previous login found");
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      const userId = parsedUser.userId;

      console.log("User ID:", userId);

      // 🔐 Backend Biometric Login
      try {
        const response = await loginbiometric(userId);
        console.log("Biometric login success:", response.data);

        if (!response.data.success) {
          handleBiometricError("Biometric verification failed");
          return;
        }

        const { token, user } = response.data;

        await EncryptedStorage.setItem("authToken", token);
        await EncryptedStorage.setItem("user", JSON.stringify(user));
        await AsyncStorage.setItem("status", "LoginSuccess");

        setFingerBgColor("#17B897");
        setFingerText("Success!");

        setTimeout(() => {
          closeBiometricModal(() => {
            navigation.reset({ index: 0, routes: [{ name: "Home" }] });
          });
        }, 600);

      } catch (apiError: any) {
        console.error("Biometric API Error:", apiError);

        if (apiError.response) {
          handleBiometricError(apiError.response.data?.message || "Server rejected biometric login");
        } else {
          handleBiometricError("Network error. Please try again.");
        }
      }

    } catch (error) {
      console.error("Biometric Prompt Error:", error);
      handleBiometricError("Authentication Error");
    }
  });
};


  const handleBiometricError = (msg: string) => {
    setFingerBgColor('#F87171');
    setFingerText(msg);
    setTimeout(() => closeBiometricModal(), 1500);
  };

  const closeBiometricModal = (callback?: () => void) => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 250,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setBiometricModalVisible(false);
      if (callback) callback();
    });
  };

  const modalTranslateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [600, 0], // Starts off-screen
  });

  return (
    <ScrollView style={s`flex-1 bg-white`} contentContainerStyle={s`flex-grow`}>
      <View style={s`px-4 pt-5`}>
        {/* Header */}
        <View style={s`flex-row items-center justify-between`}>
          <TouchableOpacity style={s`w-8 h-12 items-center justify-center`} onPress={() => navigation.goBack()}>
            <Text style={s`text-3xl text-gray-700`}>‹</Text>
          </TouchableOpacity>
          <Image source={require('../assets/wepay.png')} style={{ width: 150, height: 135, resizeMode: 'contain' }} />
          <View style={s`w-8`} />
        </View>

        <Text style={s`text-2xl font-bold text-gray-900 mb-2`}>Login to your account</Text>
        <Text style={s`text-sm text-gray-500 mb-6`}>Access your account to send, receive, and manage payments effortlessly.</Text>

        {/* Login Method Tabs */}
        <View style={s`flex-row mb-6`}>
          {['email', 'phone'].map(method => (
            <TouchableOpacity key={method} style={s`flex-1 items-center`} onPress={() => setLoginMethod(method as 'email' | 'phone')}>
              <Text style={s.style('text-sm font-semibold mb-2', loginMethod === method ? 'text-[#17B897]' : 'text-gray-400')}>
                {method === 'email' ? 'Email' : 'Phone'}
              </Text>
              <View style={[s`h-0.5 w-full rounded-full`, loginMethod === method ? { backgroundColor: '#17B897' } : s`bg-transparent`]} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Inputs */}
        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>{loginMethod === 'email' ? 'Email' : 'Phone'}</Text>
        <View style={s`bg-gray-100 rounded-2xl px-3 py-2 mb-4`}>
          <TextInput 
            style={s`text-sm text-gray-900`} 
            placeholder={loginMethod === 'email' ? 'name@example.com' : '+977 900000000'} 
            value={loginMethod === 'email' ? email : phone} 
            onChangeText={loginMethod === 'email' ? setEmail : setPhone} 
            keyboardType={loginMethod === 'email' ? 'email-address' : 'phone-pad'} 
            autoCapitalize="none" 
          />
        </View>

        <Text style={s`text-sm text-gray-900 font-semibold mb-1.5`}>Password / MPIN</Text>
        <View style={s`flex-row items-center bg-gray-100 rounded-2xl px-3 py-2 mb-6`}>
          <TextInput 
            style={s`flex-1 text-sm text-gray-900`} 
            placeholder="*******" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry={!showPassword} 
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
             <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#059669" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={s`flex-row mb-4`}>
          <TouchableOpacity 
            style={s`${isFormValid() ? 'bg-[#17B897]' : 'bg-gray-300'} flex-1 rounded-lg py-3 justify-center items-center mr-2`} 
            disabled={!isFormValid()} 
            onPress={handleLogin}
          >
            <Text style={s`text-white text-center font-semibold text-lg`}>Continue</Text>
          </TouchableOpacity>

          {isBiometricAvailable && (
            <TouchableOpacity 
              style={s`w-14 rounded-lg justify-center items-center bg-gray-50 border border-gray-200`} 
              onPress={showBiometricModal}
            >
              <Ionicons name="finger-print" size={28} color="#17B897" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={s`text-center text-gray-600 mb-6`}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Custom Biometric Modal */}
        <Modal visible={biometricModalVisible} transparent animationType="none">
          <View style={s`flex-1 bg-black/40 justify-end`}>
            {/* Overlay to close modal if clicking outside */}
            <TouchableOpacity style={s`absolute inset-0`} onPress={() => closeBiometricModal()} />
            
            <Animated.View style={[
              s`bg-white rounded-t-3xl items-center pt-10 pb-16 px-6`, 
              { transform: [{ translateY: modalTranslateY }] }
            ]}>
              <View style={s`w-12 h-1.5 bg-gray-200 rounded-full mb-8`} />
              
              <View style={[s`rounded-full p-6`, { backgroundColor: fingerBgColor }]}>
                <Ionicons 
                  name={biometryType === 'Face ID' ? 'scan-outline' : 'finger-print'} 
                  size={60} 
                  color={fingerBgColor === '#E0F5F2' ? '#17B897' : '#FFF'} 
                />
              </View>
              
              <Text style={s`text-xl font-bold text-gray-900 mt-6`}>{fingerText}</Text>
              <Text style={s`text-gray-500 text-center mt-2`}>
                Please use your {biometryType} to verify your identity quickly and securely.
              </Text>

              <TouchableOpacity 
                onPress={() => closeBiometricModal()}
                style={s`mt-8`}
              >
                <Text style={s`text-gray-400 font-semibold`}>Cancel</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Modal>
      </View>
    </ScrollView>
  );
}