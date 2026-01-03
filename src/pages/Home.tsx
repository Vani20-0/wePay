import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Image,
  Dimensions,
  Switch
} from 'react-native';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import LinearGradient from 'react-native-linear-gradient';
import { getUserProfile } from '../utils/apicall';
import EncryptedStorage from 'react-native-encrypted-storage';
import { WithNavbar } from '../components/WithNavbar';

type NavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

const { width } = Dimensions.get('window');

export default function HomePage() {
  const navigation = useNavigation<NavProp>();
  const [balance, setBalance] = useState(9000);
  const [userName, setUsername] = useState('Shubham Yadav');
  const [cardNumber] = useState('2007 0119 3958');
  const [expiryDate] = useState('05 / 25');
  const [token, setToken] = useState<string | undefined>(undefined);
  const [darkMode, setDarkMode] = useState(false); // Dark mode toggle

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token1 = await EncryptedStorage.getItem('authToken');
        if (!token1) throw new Error('Auth token not found');
        setToken(token1);

        const response = await getUserProfile(token1);
        setUsername(response.data.data.name);
        setBalance(response.data.data.balance);
      } catch (error) {
        console.log('API error:', error);
      }
    };
    fetchData();
  }, []);

  const transactions = [
    { id: 1, type: 'Salary', icon: 'account-balance-wallet', amount: 12500, date: '5:05 PM - Aug 23, 2028', color: '#1CC29F', isCredit: true },
    { id: 2, type: 'WiFi Bill', icon: 'wifi', amount: 2500, date: '6:05 PM - Aug 23, 2028', color: '#1CC29F',  isCredit: false },
    { id: 3, type: 'Electricity', icon: 'bolt', amount: 1500, date: '5:12 PM - June 23, 2021', color: '#1CC29F',  isCredit: false }
  ];

  const quickActions = [
    { id: 1, name: 'Send Money', icon: 'north' },
    { id: 2, name: 'Load Money', icon: 'south' },
    { id: 3, name: 'Bank Transfer', icon: 'account-balance' },
    { id: 4, name: 'Topup', icon: 'smartphone' }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Theme colors
  const themeColors = {
    background: darkMode ? '#0D1B2A' : '#f9fafb',
    cardBackground: darkMode ? '#142C44' : 'white',
    text: darkMode ? '#E0E0E0' : '#111827',
    subText: darkMode ? '#A0A0A0' : '#6b7280',
    quickActionIcon: darkMode ? '#1CC29F' : '#1CC29F'
  };

  return (
    <WithNavbar>
      <View style={[s`flex-1`, { backgroundColor: themeColors.background }]}>
        <StatusBar backgroundColor={darkMode ? '#0D1B2A' : '#2C4A6B'} barStyle='light-content' />
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={s`bg-[#2C4A6B] pt-12 pb-20 px-6`}>
            <View style={s`flex-row items-center justify-between mb-8`}>
              <View>
                <Text style={s`text-white text-sm opacity-90`}>{getGreeting()},</Text>
                <Text style={s`text-white text-xl font-bold mt-1`}>{userName}</Text>
              </View>
              <View style={s`flex-row items-center gap-3`}>
                {/* Notification + Dark Mode Switch */}
                <View style={s`relative`}>
                  <Ionicons name="notifications-none" size={26} color="white" />
                  <Switch 
                    value={darkMode} 
                    onValueChange={setDarkMode} 
                    thumbColor={darkMode ? "#1CC29F" : "#f4f3f4"}
                    trackColor={{ false: "#d1d5db", true: "#16A085" }}
                    style={s`absolute top-5 left-8`}
                  />
                  <View style={s`absolute -top-1 -right-1 w-5 h-5 bg-[#1CC29F] rounded-full items-center justify-center`}>
                    <Text style={s`text-white text-xs font-bold`}>3</Text>
                  </View>
                </View>

                <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                  <View style={s`w-10 h-10 bg-white rounded-full items-center justify-center`}>
                    <Ionicons name="person" size={24} color="#2C4A6B" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Card */}
          <View style={s`-mt-22 px-6`}>
            <View style={s`rounded-3xl overflow-hidden shadow-2xl`}>
              <LinearGradient
                colors={['#1CC29F', '#16A085', '#0E7C6B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={s`p-6 h-60 relative`}
              >
                <View style={s`absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-10`} />
                <View style={s`absolute bottom-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -ml-16 -mb-10`} />
                <View style={s`absolute top-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full`} />
                <View style={s`absolute bottom-0 right-0 w-24 h-24 bg-white opacity-8 rounded-full -mr-6 -mb-6`} />

                <View style={s`flex-row justify-between items-start`}>
                  <Text style={s`text-white text-lg font-bold tracking-wider`}>{userName}</Text>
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
                <Text style={s`text-white text-md font-bold mb-6 mt-2`}>{expiryDate}</Text>
                <View style={s`mt-0 mb-4`}>
                  <Text style={s`text-white text-sm opacity-80`}>Total Balance</Text>
                  <Text style={s`text-white text-3xl font-bold mt-1`}>₹{balance.toLocaleString()}</Text>
                </View>
                <View style={s`w-24 h-20 absolute bottom-1 right-6`}>
                  <Image source={require('../assets/white.png')} style={s`w-full h-full`} resizeMode="contain" />
                </View>
              </LinearGradient>
            </View>

            {/* Quick Actions */}
            <View style={[s`rounded-3xl p-6 shadow-md mt-4`, { backgroundColor: themeColors.cardBackground }]}>
              <View style={s`flex-row justify-between`}>
                {quickActions.map((action) => (
                  <TouchableOpacity key={action.id} style={s`items-center flex-1`} onPress={() => console.log(action.name)}>
                    <View style={[s`w-14 h-14 rounded-2xl items-center justify-center mb-2`, { backgroundColor: darkMode ? '#1A2C3B' : '#E8F9F5' }]}>
                      <Ionicons name={action.icon} size={26} color={themeColors.quickActionIcon} />
                    </View>
                    <Text style={[s`text-xs text-center`, { color: themeColors.subText }]}>{action.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Transactions */}
            <View style={s`px-0 py-6`}>
              <View style={s`flex-row items-center justify-between mb-4`}>
                <Text style={[s`text-xl font-bold`, { color: themeColors.text }]}>Transactions</Text>
                <TouchableOpacity onPress={() => console.log('View All')}>
                  <Text style={[s`font-semibold`, { color: '#1CC29F' }]}>View All</Text>
                </TouchableOpacity>
              </View>
              <View style={[s`rounded-3xl overflow-hidden`, { backgroundColor: themeColors.cardBackground }]}>
                {transactions.map((transaction, index) => (
                  <View key={transaction.id}>
                    <TouchableOpacity style={s`flex-row items-center justify-between p-4`} onPress={() => console.log('Transaction:', transaction.id)}>
                      <View style={s`flex-row items-center gap-4 flex-1`}>
                        <View style={[s`w-12 h-12 rounded-full items-center justify-center`, { backgroundColor: darkMode ? '#1A2C3B' : '#E8F9F5' }]}>
                          <Ionicons name={transaction.icon} size={24} color={themeColors.quickActionIcon} />
                        </View>
                        <View style={s`flex-1`}>
                          <Text style={[s`font-semibold text-base`, { color: themeColors.text }]}>{transaction.type}</Text>
                          <Text style={[s`text-xs mt-1`, { color: themeColors.subText }]}>{transaction.date}</Text>
                        </View>
                      </View>
                      <Text style={[s`font-bold text-base`, { color: transaction.isCredit ? '#1CC29F' : 'red' }]}>
                        {transaction.isCredit ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                      </Text>
                    </TouchableOpacity>
                    {index < transactions.length - 1 && (
                      <View style={[s`h-px mx-4`, { backgroundColor: darkMode ? '#1A2C3B' : '#E5E7EB' }]} />
                    )}
                  </View>
                ))}
              </View>

              {/* Services */}
              <View style={s`mt-6`}>
                <Text style={[s`text-lg font-bold mb-4`, { color: themeColors.text }]}>Services</Text>
                <View style={s`flex-row gap-3`}>
                  <TouchableOpacity style={[s`flex-1 rounded-2xl p-4 shadow-md items-center`, { backgroundColor: darkMode ? '#1A2C3B' : '#2C4A6B' }]}>
                    <Ionicons name="card-giftcard" size={32} color={themeColors.quickActionIcon} />
                    <Text style={[s`font-bold mt-2`, { color: '#fff' }]}>Rewards</Text>
                    <Text style={[s`text-xs mt-1`, { color: '#fff', opacity: 0.9 }]}>Redeem points</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={[s`flex-1 rounded-2xl p-4 shadow-md items-center`, { backgroundColor: darkMode ? '#1CC29F' : '#1CC29F' }]}>
                    <Ionicons name="receipt-long" size={32} color="#fff" />
                    <Text style={[s`font-bold mt-2`, { color: '#fff' }]}>Bills</Text>
                    <Text style={[s`text-xs mt-1`, { color: '#fff', opacity: 0.9 }]}>Pay utilities</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </WithNavbar>
  );
}
