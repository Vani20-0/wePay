import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Image,
  Dimensions
} from 'react-native';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import {jwtDecode} from 'jwt-decode';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import LinearGradient from 'react-native-linear-gradient';
import {getUserProfile, getBalance} from '../utils/apicall';
import EncryptedStorage from 'react-native-encrypted-storage';
import { WithNavbar } from '../components/WithNavbar';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export default function HomePage({ navigation, route }: Props) {
  const [balance, setBalance] = useState(9000);
  const [activePage, setActivePage] = useState('Home');
  const [userName, setUsername] = useState('Shubham Yadav');
  const [walletId, setWalletId] = useState('2007 0119 3958');
  const [expiryDate] = useState('05 / 25');

  const formatWalletId = (id) => {
    return id.replace(/(.{4})/g, '$1 ').trim();
  };

  const [token, setToken] = useState<string | undefined>(undefined);
  useEffect(() => {
  const fetchData = async () => {
    try {
      const accessToken = await EncryptedStorage.getItem('accessToken');
      console.log(accessToken)
      if (!accessToken) {
    throw new Error('Auth token not found');
  }

  setToken(accessToken);

  const response = await getUserProfile(accessToken);
  const balance = await getBalance(response.data.walletId)
  const formattedWalletId = formatWalletId(response.data.walletId);

  setUsername(response.data.profile.name);
  setWalletId(formattedWalletId)
  setBalance(balance.data.balance);
    } catch (error) {
      console.log('API error:', error);
    }
  };

  fetchData();
}, []);
  const handleNavigate = (pageId: string) => {
    setActivePage(pageId);
    switch (pageId) {
      case 'home':
        break;
      case 'stats':
        break;
      case 'cards':
        break;
      case 'settings':
        navigation.navigate('Profile');
        break;
    }
  };
  
  const transactions = [
    {
      id: 1,
      type: 'Salary',
      icon: 'account-balance-wallet',
      amount: 12500,
      date: '5:05 PM - Aug 23, 2028',
      color: '#1CC29F',
      bgColor: '#E8F9F5',
      isCredit: true
    },
    {
      id: 2,
      type: 'WiFi Bill',
      icon: 'wifi',
      amount: 2500,
      date: '6:05 PM - Aug 23, 2028',
      color: '#1CC29F',
      bgColor: '#E8F9F5',
      isCredit: false
    },
    {
      id: 3,
      type: 'Electricity',
      icon: 'bolt',
      amount: 1500,
      date: '5:12 PM - June 23, 2021',
      color: '#1CC29F',
      bgColor: '#E8F9F5',
      isCredit: false
    }
  ];

  const quickActions = [
    { id: 1, name: 'Send Money', icon: 'north', color: '#1CC29F' },
    { id: 2, name: 'Load Money', icon: 'south', color: '#1CC29F' },
    { id: 3, name: 'Bank Transfer', icon: 'account-balance', color: '#1CC29F' },
    { id: 4, name: 'Offline Balance', icon: 'money-off', color: '#1CC29F' }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <WithNavbar>
    <View style={s`flex-1 bg-gray-50`}>
      <StatusBar backgroundColor="#2C4A6B" barStyle="light-content" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={s`bg-[#2C4A6B] pt-6 pb-20 px-6`}>
          <View style={s`flex-row items-center justify-between mb-8`}>
            <View>
              <Text style={s`text-white text-sm opacity-90`}>{getGreeting()},</Text>
              <Text style={s`text-white text-xl font-bold mt-1`}>{userName}</Text>
            </View>
            <View style={s`flex-row items-center gap-3`}>
              <TouchableOpacity style={s`relative`}>
                <Ionicons name="notifications-none" size={26} color="white" />
                <View style={s`absolute -top-1 -right-1 w-5 h-5 bg-[#1CC29F] rounded-full items-center justify-center`}>
                  <Text style={s`text-white text-xs font-bold`}>3</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                <View style={s`w-10 h-10 bg-white rounded-full items-center justify-center`}>
                  <Ionicons name="person" size={24} color="#2C4A6B" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Card UI */}
        <View style={s`-mt-22 px-6`}>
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
                  onPress={() => navigation.navigate('QRCode',  {walletId: walletId})}
                >
                  <Ionicons name="qr-code-2" size={24} color="white" />
                </TouchableOpacity>
              </View>

      

              {/* Card Number */}
              <Text style={s`text-white text-xl font-semibold tracking-widest mb-4`}>
                {walletId}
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

          {/* Quick Actions */}
          <View style={s`bg-white rounded-3xl p-6 shadow-md mt-4`}>
          
            <View style={s`flex-row justify-between`}>
              {quickActions.map((action) => (
                <TouchableOpacity 
                  key={action.id}
                  style={s`items-center flex-1`}
                  onPress={() => navigation.navigate('OfflineBalance')}
                >
                  <View style={s`w-14 h-14 bg-[#E8F9F5] rounded-2xl items-center justify-center mb-2`}>
                    <Ionicons name={action.icon} size={26} color={action.color} />
                  </View>
                  <Text style={s`text-xs text-gray-600 text-center`}>{action.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* Transactions Section */}
        <View style={s`px-6 py-6`}>
          <View style={s`flex-row items-center justify-between mb-4`}>
            <Text style={s`text-xl font-bold text-gray-900`}>Transactions</Text>
            <TouchableOpacity onPress={() => console.log('View All')}>
              <Text style={s`text-[#1CC29F] font-semibold`}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={s`bg-white rounded-3xl shadow-sm overflow-hidden`}>
            {transactions.map((transaction, index) => (
              <View key={transaction.id}>
                <TouchableOpacity 
                  style={s`flex-row items-center justify-between p-4`}
                  onPress={() => console.log('Transaction:', transaction.id)}
                >
                  <View style={s`flex-row items-center gap-4 flex-1`}>
                    <View style={[s`w-12 h-12 rounded-full items-center justify-center`, { backgroundColor: transaction.bgColor }]}>
                      <Ionicons name={transaction.icon} size={24} color={transaction.color} />
                    </View>
                    <View style={s`flex-1`}>
                      <Text style={s`font-semibold text-gray-900 text-base`}>
                        {transaction.type}
                      </Text>
                      <Text style={s`text-xs text-gray-500 mt-1`}>
                        {transaction.date}
                      </Text>
                    </View>
                  </View>
                  <Text style={s`font-bold text-base ${transaction.isCredit ? 'text-[#1CC29F]' : 'text-red-500'}`}>
                    {transaction.isCredit ? '+' : '-'}रु{transaction.amount.toLocaleString()}
                  </Text>
                </TouchableOpacity>
                {index < transactions.length - 1 && (
                  <View style={s`h-px bg-gray-100 mx-4`} />
                )}
              </View>
            ))}
          </View>

          {/* Services Section */}
          <View style={s`mt-6`}>
            <Text style={s`text-lg font-bold text-gray-900 mb-4`}>Services</Text>
            <View style={s`flex-row gap-3`}>
              <TouchableOpacity style={s`flex-1 bg-[#2C4A6B] rounded-2xl p-4 shadow-md`}>
                <Ionicons name="card-giftcard" size={32} color="#1CC29F" />
                <Text style={s`text-white font-bold mt-2`}>Rewards</Text>
                <Text style={s`text-white text-xs opacity-90 mt-1`}>Redeem points</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s`flex-1 bg-[#1CC29F] rounded-2xl p-4 shadow-md`}>
                <Ionicons name="receipt-long" size={32} color="white" />
                <Text style={s`text-white font-bold mt-2`}>Bills</Text>
                <Text style={s`text-white text-xs opacity-90 mt-1`}>Pay utilities</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
    </WithNavbar>
  );
}
