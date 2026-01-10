import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Animated,
  Modal,
  Alert,
} from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import Ionicon from 'react-native-vector-icons/Ionicons'
import ReactNativeBiometrics from 'react-native-biometrics';
import { RootStackParamList } from './MainStack';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'OfflineBalance'>;
const MAX_BIOMETRIC_ATTEMPTS = 1;
export default function OfflineBalance() {
  const navigation = useNavigation<NavProp>();
  const [mpin, setMpin] = useState('');
  const [showMpinModal, setShowMpinModal] = useState(false);
  const [offlineBalance, setOfflineBalance] = useState(0);
  const [biometricFails, setBiometricFails] = useState(0);
  const [offlineAmount, setOfflineAmount] = useState('');
  const [balance] = useState(9000);
  const [userName] = useState('Shubham Yadav');
  const [cardNumber] = useState('2007 0119 3958');
  const [expiryDate] = useState('05 / 25');
  const [showBalance, setShowBalance] = useState(false);
  const [showMPIN, setShowMPIN] = useState(false);

  const loadAmount = Number(offlineAmount) || 0;
  const animatedOffline = useRef(new Animated.Value(offlineBalance)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showBalance) {
      Animated.timing(animatedOffline, {
        toValue: offlineBalance,
        duration: 400,
        useNativeDriver: false,
      }).start();
    }
  }, [offlineBalance, showBalance]);

  useEffect(() => {
    if (showMpinModal) {
      Animated.spring(slideAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [showMpinModal]);

const handleLoadMoney = async () => {
  if (!loadAmount || loadAmount <= 0) return;

  // If already failed too many times → MPIN
  if (biometricFails >= MAX_BIOMETRIC_ATTEMPTS) {
    setShowMpinModal(true);
    return;
  }

  const rnBiometrics = new ReactNativeBiometrics();

  try {
    const { available } = await rnBiometrics.isSensorAvailable();

    if (!available) {
      setShowMpinModal(true);
      return;
    }

    const { success } = await rnBiometrics.simplePrompt({
      promptMessage: 'Confirm your fingerprint to load money',
    });

    if (success) {
      setBiometricFails(0);
      setOfflineBalance(prev => prev + loadAmount);
      setOfflineAmount('');
    } else {
      setBiometricFails(prev => prev + 1);

      if (biometricFails + 1 >= MAX_BIOMETRIC_ATTEMPTS) {
        setShowMpinModal(true);
      } else {
        Alert.alert(
          'Authentication Failed',
          `Fingerprint not recognized (${biometricFails + 1}/${MAX_BIOMETRIC_ATTEMPTS})`
        );
      }
    }
  } catch (error) {
    // Any error → fallback to MPIN
    setShowMpinModal(true);
  }
};


const handleMpinSubmit = () => {
  if (mpin.length !== 4) {
    Alert.alert('Invalid MPIN', 'Please enter a valid 4-digit MPIN');
    return;
  }
  setBiometricFails(0);

  setOfflineBalance(prev => prev + loadAmount);
  setOfflineAmount('');
  setMpin('');
  setShowMpinModal(false);
};

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [500, 0],
  });

  return (
    <View style={s`flex-1 bg-white`}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={s`bg-[#2C4A6B] px-6 py-5 flex-row items-center justify-between`}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={30} color="white" />
          </TouchableOpacity>
          <Text style={s`text-white text-xl font-semibold ml-4 `}>
            Offline Load Money
          </Text>
          <View style={s`w-9`} />
        </View>

        {/* Card */}
        <View style={s`mt-6 px-6`}>
          <View style={s`rounded-3xl overflow-hidden shadow-2xl`}>
            <LinearGradient
              colors={['#1CC29F', '#16A085', '#0E7C6B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={s`p-6 h-60 relative`}
            >
              <View
                style={s`absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-10`}
              />
              <View
                style={s`absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -ml-16 -mb-10`}
              />
              <View
                style={s`absolute top-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full`}
              />
              <View
                style={s`absolute bottom-0 right-0 w-24 h-24 bg-white opacity-8 rounded-full -mr-6 -mb-6`}
              />
              <View style={s`flex-row justify-between items-start `}>
                <Text style={s`text-white text-lg font-bold tracking-wider`}>
                  {userName}
                </Text>
                <TouchableOpacity
                  style={s`bg-white bg-opacity-20 p-2 rounded-lg`}
                  onPress={() => navigation.navigate('QRCode')}
                >
                  <Ionicons name="qr-code-2" size={24} color="white" />
                </TouchableOpacity>
              </View>
              <Text style={s`text-white text-xl font-semibold tracking-widest mb-4`}>
                {cardNumber}
              </Text>
              <Text style={s`text-white text-md font-bold mb-6 mt-2`}>
                {expiryDate}
              </Text>
              <View style={s`mt-0 mb-4`}>
                <Text style={s`text-white text-sm opacity-80`}>Total Balance</Text>
                <Text style={s`text-white text-3xl font-bold mt-1`}>
                  रु{balance.toLocaleString()}
                </Text>
              </View>
              <View style={s`w-24 h-20 absolute bottom-1 right-6`}>
                <Image
                  source={require('../assets/white.png')}
                  style={s`w-full h-full`}
                  resizeMode="contain"
                />
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Offline Balance */}
        <View style={s`px-6 mt-8`}>
          <View
            style={s`bg-gray-100 rounded-xl px-5 py-4 border shadow-md border-gray-100 flex-row items-center justify-between`}
          >
            <View>
              <Text style={s`text-gray-500 text-sm`}>Offline Balance</Text>
              <Animated.Text style={s`text-2xl font-bold text-gray-900`}>
                {showBalance ? `₹ ${offlineBalance.toFixed(2)}` : '₹ XXXX'}
              </Animated.Text>
            </View>

            <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
              <Ionicon
                name={showBalance ? 'eye-off-outline' : 'eye-outline'}
                size={24}
                color="#2f4663"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Input */}
        <View style={s`px-6 mt-8`}>
          <Text style={s`text-gray-700 mb-2 font-medium`}>Enter Amount to Load</Text>

          <View style={s`bg-gray-50 rounded-xl px-5 py-3 border border-gray-200`}>
            <View style={s`flex-row items-center`}>
              <Text style={s`text-xl font-semibold text-gray-400 mr-2`}>₹</Text>
              <TextInput
                placeholder="0.00"
                keyboardType="numeric"
                value={offlineAmount}
                onChangeText={setOfflineAmount}
                style={s`text-xl font-semibold text-gray-900 flex-1 py-0`}
                placeholderTextColor="#D1D5DB"
              />
            </View>
          </View>
        </View>

        {/* Button */}
        <View style={s`px-6 mt-10 mb-12`}>
          <TouchableOpacity
            onPress={handleLoadMoney}
            disabled={loadAmount <= 0}
            style={s`w-full py-4 rounded-full ${
              loadAmount <= 0 ? 'bg-gray-300' : 'bg-[#17B897]'
            }`}
          >
            <Text style={s`text-center text-white text-lg font-semibold`}>
              Load Money
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* MPIN Bottom Sheet Modal */}
      <Modal transparent visible={showMpinModal} animationType="none">
        <TouchableOpacity 
          style={s`flex-1 bg-black bg-opacity-50`}
          activeOpacity={1}
          onPress={() => setShowMpinModal(false)}
        >
          <Animated.View 
            style={[
              s`absolute bottom-0 w-full bg-white rounded-t-3xl shadow-2xl`,
              { transform: [{ translateY }] }
            ]}
          >
            <TouchableOpacity activeOpacity={1}>
              {/* Handle Bar */}
              <View style={s`items-center pt-3 pb-2`}>
                <View style={s`w-14 h-1.5 bg-gray-300 rounded-full`} />
              </View>

              {/* Content */}
              <View style={s`px-6 pb-8 pt-4`}>
                {/* Icon and Title */}
                <View style={s`items-center mb-6`}>
                  <View style={s`bg-[#17B897] bg-opacity-10 p-4 rounded-full mb-3`}>
                    <Ionicon name="lock-closed" size={28} color="#17B897" />
                  </View>
                  <Text style={s`text-xl font-bold text-gray-800 mb-1`}>
                    Enter MPIN
                  </Text>
                  <Text style={s`text-gray-500 text-center text-sm`}>
                    Please enter your 4-digit MPIN to continue
                  </Text>
                </View>

                {/* MPIN Input with Eye Icon */}
                <View style={s`mb-6`}>
                  <View style={s`bg-gray-50 rounded-2xl border-2 h-15 border-gray-200 px-3 flex-row items-center`}>
                    <TextInput
                      keyboardType="numeric"
                      maxLength={4}
                      value={mpin}
                      onChangeText={setMpin}
                      secureTextEntry={!showMPIN}
                      style={s`flex-1 text-center text-2xl tracking-widest font-bold text-gray-800`}
                      placeholder="••••"
                      placeholderTextColor="#D1D5DB"
                    />
                    <TouchableOpacity 
                      style={s`ml-3 bg-[#17B897] bg-opacity-10 p-2.5 rounded-xl`}
                      onPress={() => setShowMPIN(!showMPIN)}
                    >
                      <Ionicon name={showMPIN ? 'eye-off-outline' : 'eye-outline'} size={18} color="#17B897" />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                  onPress={handleMpinSubmit}
                  style={s`bg-[#17B897] py-3 rounded-2xl mb-3`}
                >
                  <Text style={s`text-white text-center font-bold text-lg`}>
                    Load Money
                  </Text>
                </TouchableOpacity>

                {/* Cancel Button */}
                <TouchableOpacity
                  onPress={() => setShowMpinModal(false)}
                  style={s`py-3 mb-3`}
                >
                  <Text style={s`text-center text-gray-500 font-semibold`}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}