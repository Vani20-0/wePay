import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Animated,
} from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from './MainStack';

type NavProp = NativeStackNavigationProp<
  RootStackParamList,
  'OfflineBalance'
>;

export default function OfflineBalance() {
  const navigation = useNavigation<NavProp>();

  const [offlineBalance, setOfflineBalance] = useState(0);
  const [offlineAmount, setOfflineAmount] = useState('');
  const [balance] = useState(9000);
  const [userName] = useState('Shubham Yadav');
  const [cardNumber] = useState('2007 0119 3958');
  const [expiryDate] = useState('05 / 25');
  const [showBalance, setShowBalance] = useState(false);

  const loadAmount = Number(offlineAmount) || 0;

  const animatedOffline = useRef(
    new Animated.Value(offlineBalance)
  ).current;

  useEffect(() => {
  if (!showBalance) return;

  Animated.timing(animatedOffline, {
    toValue: offlineBalance,
    duration: 400,
    useNativeDriver: false,
  }).start();
}, [offlineBalance, showBalance]);


  const handleNext = () => {
    if (!loadAmount || loadAmount <= 0) return;
    setOfflineBalance(prev => prev + loadAmount);
    setOfflineAmount('');
  };

  return (
    <View style={s`flex-1 bg-white`}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s`bg-[#2C4A6B] px-6 py-5 flex-row items-center`}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={s`text-white text-xl font-semibold ml-4`}>
            Offline Load Money
          </Text>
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
              {/* Abstract Circles */}
              <View style={s`absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-10`} />
              <View style={s`absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -ml-16 -mb-10`} />
              <View style={s`absolute top-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full`} />
              <View style={s`absolute bottom-0 right-0 w-24 h-24 bg-white opacity-8 rounded-full -mr-6 -mb-6`} />

              {/* Card Header */}
              <View style={s`flex-row justify-between items-start `}>
                <Text style={s`text-white text-lg font-bold tracking-wider`}>{userName}</Text>
                <TouchableOpacity 
                  style={s`bg-white bg-opacity-20 p-2 rounded-lg`}
                  onPress={() => navigation.navigate('QRCode')}
                >
                  <Ionicons name="qr-code-2" size={24} color="white" />
                </TouchableOpacity>
              </View>

      

              {/* Card Number */}
              <Text style={s`text-white text-xl font-semibold tracking-widest mb-4`}>
                {cardNumber}
              </Text>

              {/* Expiry Date */}
                <Text style={s`text-white text-md font-bold mb-6 mt-2`}>{expiryDate}</Text>
              

              {/* Balance Section */}
              <View style={s`mt-0 mb-4`}>
                <Text style={s`text-white text-sm opacity-80`}>Total Balance</Text>
                <Text style={s`text-white text-3xl font-bold mt-1`}>रु{balance.toLocaleString()}</Text>
              </View>

              {/* WEPAY Logo */}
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
          <View style={s`bg-gray-50 rounded-xl px-5 py-4 border border-gray-100 flex-row items-center justify-between`}>
            <View>
              <Text style={s`text-gray-500 text-sm`}>
                Offline Balance
              </Text>
              <Animated.Text style={s`text-2xl font-bold text-gray-900`}>
  {showBalance ? `₹ ${offlineBalance.toFixed(2)}` : '₹ XXXX'}
</Animated.Text>

            </View>

            <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
                          <Ionicons
                            name={showBalance ? 'eye-off-outline' : 'eye-outline'}
                            size={24}
                            color="#2f4663"
                          />
                        </TouchableOpacity>
          </View>
        </View>

        {/* Input */}
        <View style={s`px-6 mt-8`}>
          <Text style={s`text-gray-700 mb-2 font-medium`}>
            Enter Amount to Load
          </Text>

          <View style={s`bg-gray-50 rounded-xl px-5 py-3 border  border-gray-200`}>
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
            onPress={handleNext}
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
    </View>
  );
}
