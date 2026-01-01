import React, { useState } from 'react';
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
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import { WithNavbar } from '../components/WithNavbar';
type NavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;
const { width } = Dimensions.get('window');

export default function HomePage() {
  const navigation = useNavigation<NavProp>();
  const [balance] = useState(9000);
  const [rewardPoints] = useState(24);
  const [userName] = useState('Shubham Yadav');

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
      color: '#3D5A80',
      bgColor: '#E8EDF2',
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
    { id: 4, name: 'Topup', icon: 'smartphone', color: '#1CC29F' }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <WithNavbar 
  activePage={activePage}
  onNavigate={handleNavigate}
>
    <View style={s`flex-1 bg-gray-50`}>
      <StatusBar backgroundColor="#2C4A6B" barStyle="light-content" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section with Extended Blue Background */}
        <View style={s`bg-[#2C4A6B] pt-12 pb-32 px-6`}>
          {/* Top Bar */}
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
              <TouchableOpacity>
                <View style={s`w-10 h-10 bg-white rounded-full items-center justify-center`}>
                  <Ionicons name="person" size={24} color="#2C4A6B" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Balance Card - Overlapping the blue background */}
        <View style={s`-mt-24 px-6`}>
          <View style={s`bg-white rounded-3xl p-6 shadow-lg border-2 border-[#1CC29F]`}>
            <View style={s`items-center mb-4`}>
              <Text style={s`text-sm text-gray-500 mb-2`}>Total Balance</Text>
              <Text style={s`text-4xl font-bold text-[#2C4A6B]`}>₹{balance.toLocaleString()}</Text>
              
              <View style={s`flex-row items-center gap-2 mt-3 bg-[#FFF8E7] px-4 py-2 rounded-full`}>
                <Ionicons name="stars" size={16} color="#F59E0B" />
                <Text style={s`text-xs text-gray-600`}>Reward Points:</Text>
                <Text style={s`text-sm font-bold text-[#F59E0B]`}>{rewardPoints}</Text>
              </View>
            </View>

            <View style={s`h-px bg-gray-200 my-4`} />

            <View style={s`flex-row justify-between items-center`}>
              <View>
                <Text style={s`text-xs text-gray-500`}>Account</Text>
                <Text style={s`text-sm font-semibold text-[#2C4A6B] mt-1`}>**** 4523</Text>
              </View>
              <TouchableOpacity style={s`bg-[#E8F9F5] p-3 rounded-full`}>
                <Ionicons name="qr-code-scanner" size={24} color="#1CC29F" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Quick Actions - Separate Card */}
          <View style={s`bg-white rounded-3xl p-6 shadow-md mt-4`}>
            <Text style={s`text-base font-bold text-[#2C4A6B] mb-4`}>Quick Actions</Text>
            <View style={s`flex-row justify-between`}>
              {quickActions.map((action) => (
                <TouchableOpacity 
                  key={action.id}
                  style={s`items-center flex-1`}
                  onPress={() => console.log(action.name)}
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
                    {transaction.isCredit ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                  </Text>
                </TouchableOpacity>
                {index < transactions.length - 1 && (
                  <View style={s`h-px bg-gray-100 mx-4`} />
                )}
              </View>
            ))}
          </View>

          {/* Additional Features Section */}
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

      {/* Bottom Navigation */}
      <View style={s`bg-white border-t border-gray-200 shadow-lg`}>
        <View style={s`flex-row items-center justify-around py-3`}>
          <TouchableOpacity style={s`items-center py-2`}>
            <Ionicons name="home" size={26} color="#1CC29F" />
            <Text style={s`text-xs text-[#1CC29F] font-semibold mt-1`}>Home</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={s`items-center py-2`}>
            <Ionicons name="store" size={26} color="#9ca3af" />
            <Text style={s`text-xs text-gray-500 mt-1`}>Merchant</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={s`w-14 h-14 bg-[#1CC29F] rounded-full items-center justify-center -mt-6 shadow-xl`}
          >
            <Ionicons name="qr-code-scanner" size={28} color="white" />
          </TouchableOpacity>
          
          <TouchableOpacity style={s`items-center py-2`}>
            <Ionicons name="history" size={26} color="#9ca3af" />
            <Text style={s`text-xs text-gray-500 mt-1`}>History</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={s`items-center py-2`} onPress={() => navigation.navigate('Profile')}>
            <Ionicons name="person-outline" size={26} color="#9ca3af" />
            <Text style={s`text-xs text-gray-500 mt-1`}>Profile</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </WithNavbar>
  );
}