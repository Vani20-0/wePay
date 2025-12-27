import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  SafeAreaView,
  Dimensions
} from 'react-native';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import s from 'twrnc';
<<<<<<< HEAD
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
=======
import { Navbar } from '../components/navbar'; // Import your navbar component
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack'; // Adjust path as needed

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
>>>>>>> 264a5d538be71c847b255a7caf5751d0afba4bb6

type NavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;
const { width } = Dimensions.get('window');

export default function HomePage() {
<<<<<<< HEAD
   const navigation = useNavigation<NavProp>();
=======
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [activePage, setActivePage] = useState('home');
>>>>>>> 264a5d538be71c847b255a7caf5751d0afba4bb6
  const [balance] = useState(9000);
  const [rewardPoints] = useState(24);
  const [userName] = useState('Shubham Yadav');

  const handleNavigate = (pageId: string) => {
    setActivePage(pageId);
    
    // Navigate to different screens based on navbar item
    switch (pageId) {
      case 'home':
        // Already on home
        break;
      case 'stats':
        // Navigate to stats screen if you have one, or stay on home
        // navigation.navigate('Stats');
        break;
      case 'cards':
        // Navigate to cards screen if you have one
        // navigation.navigate('Cards');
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
      color: '#3b82f6',
      bgColor: '#dbeafe',
      isCredit: true
    },
    {
      id: 2,
      type: 'WiFi Bill',
      icon: 'wifi',
      amount: 2500,
      date: '6:05 PM - Aug 23, 2028',
      color: '#8b5cf6',
      bgColor: '#ede9fe',
      isCredit: false
    },
    {
      id: 3,
      type: 'Electricity',
      icon: 'bolt',
      amount: 1500,
      date: '5:12 PM - June 23, 2021',
      color: '#f59e0b',
      bgColor: '#fef3c7',
      isCredit: false
    }
  ];

  const quickActions = [
    { id: 1, name: 'Send Money', icon: 'north', color: '#3b82f6' },
    { id: 2, name: 'Load Money', icon: 'south', color: '#10b981' },
    { id: 3, name: 'Bank Transfer', icon: 'account-balance', color: '#8b5cf6' },
    { id: 4, name: 'Topup', icon: 'smartphone', color: '#f59e0b' }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <SafeAreaView style={s`flex-1 bg-gray-50`}>
      <StatusBar backgroundColor="#3b82f6" barStyle="light-content" />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s`pb-24`} // Add padding for navbar
      >
        {/* Blue Header Section */}
        <View style={s`bg-blue-600 px-6 pt-2 pb-8`}>
          {/* Top Bar */}
          <View style={s`flex-row items-center justify-between mb-6`}>
            <View>
              <Text style={s`text-white text-sm opacity-90`}>{getGreeting()},</Text>
              <Text style={s`text-white text-xl font-bold mt-1`}>{userName}</Text>
            </View>
            <View style={s`flex-row items-center gap-3`}>
              <TouchableOpacity style={s`relative`}>
                <Ionicons name="notifications-none" size={26} color="white" />
                <View style={s`absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full items-center justify-center`}>
                  <Text style={s`text-white text-xs font-bold`}>3</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                <View style={s`w-10 h-10 bg-white rounded-full items-center justify-center`}>
                  <Ionicons name="person" size={24} color="#3b82f6" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content Container */}
        <View style={s`px-6 -mt-8`}>
          {/* Balance Card */}
          <View style={s`bg-white rounded-3xl p-6 shadow-lg mb-6`}>
            {/* QR Code Section */}
            <View style={s`flex-row items-center mb-6`}>
              <View style={s`flex-1 flex-row items-center`}>
                <View style={s`w-20 h-20 bg-gray-100 rounded-xl items-center justify-center mr-4`}>
                  <View style={s`w-16 h-16 bg-black rounded`}>
                    {/* QR Code placeholder */}
                    <View style={s`flex-1 items-center justify-center`}>
                      <Text style={s`text-white text-xs`}>QR</Text>
                    </View>
                  </View>
                </View>
                <View style={s`flex-1`}>
                  <View style={s`flex-row items-baseline gap-2 mb-2`}>
                    <Text style={s`text-sm text-gray-500`}>Balance</Text>
                    <Text style={s`text-2xl font-bold text-gray-900`}>₹{balance.toLocaleString()}</Text>
                  </View>
                  <View style={s`flex-row items-center gap-2`}>
                    <Ionicons name="stars" size={16} color="#f59e0b" />
                    <Text style={s`text-xs text-gray-500`}>Reward Points</Text>
                    <Text style={s`text-sm font-bold text-amber-600`}>{rewardPoints}</Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity style={s`bg-blue-50 p-2 rounded-full`}>
                <Ionicons name="qr-code-scanner" size={24} color="#3b82f6" />
              </TouchableOpacity>
            </View>

            {/* Barcode */}
            <View style={s`bg-gray-50 rounded-2xl p-3 mb-4`}>
              <View style={s`h-12 bg-white rounded-lg items-center justify-center`}>
                <View style={s`flex-row gap-0.5`}>
                  {[...Array(20)].map((_, i) => (
                    <View 
                      key={i} 
                      style={s`w-1 bg-black ${i % 3 === 0 ? 'h-10' : i % 2 === 0 ? 'h-8' : 'h-6'}`} 
                    />
                  ))}
                </View>
              </View>
            </View>

            {/* Quick Actions */}
            <View style={s`flex-row justify-between`}>
              {quickActions.map((action) => (
                <TouchableOpacity 
                  key={action.id}
                  style={s`items-center flex-1`}
                  onPress={() => console.log(action.name)}
                >
                  <View style={s`w-12 h-12 bg-blue-50 rounded-full items-center justify-center mb-2`}>
                    <Ionicons name={action.icon} size={24} color={action.color} />
                  </View>
                  <Text style={s`text-xs text-gray-600 text-center`}>{action.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Transactions Section */}
          <View style={s`mb-6`}>
            <View style={s`flex-row items-center justify-between mb-4`}>
              <Text style={s`text-xl font-bold text-gray-900`}>Transactions</Text>
              <TouchableOpacity onPress={() => console.log('View All')}>
                <Text style={s`text-blue-600 font-semibold`}>View All</Text>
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
                    <Text style={s`font-bold text-base ${transaction.isCredit ? 'text-green-600' : 'text-red-500'}`}>
                      {transaction.isCredit ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                    </Text>
                  </TouchableOpacity>
                  {index < transactions.length - 1 && (
                    <View style={s`h-px bg-gray-100 mx-4`} />
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* Additional Features Section */}
          <View style={s`mb-8`}>
            <Text style={s`text-lg font-bold text-gray-900 mb-4`}>Services</Text>
            <View style={s`flex-row gap-3`}>
              <TouchableOpacity style={s`flex-1 bg-purple-500 rounded-2xl p-4 shadow-md`}>
                <Ionicons name="card-giftcard" size={32} color="white" />
                <Text style={s`text-white font-bold mt-2`}>Rewards</Text>
                <Text style={s`text-white text-xs opacity-90 mt-1`}>Redeem points</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s`flex-1 bg-blue-500 rounded-2xl p-4 shadow-md`}>
                <Ionicons name="receipt-long" size={32} color="white" />
                <Text style={s`text-white font-bold mt-2`}>Bills</Text>
                <Text style={s`text-white text-xs opacity-90 mt-1`}>Pay utilities</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
<<<<<<< HEAD

      {/* Bottom Navigation */}
      <View style={s`bg-white border-t border-gray-200 shadow-lg`}>
        <View style={s`flex-row items-center justify-around py-3`}>
          <TouchableOpacity style={s`items-center py-2`}>
            <Ionicons name="home" size={26} color="#3b82f6" />
            <Text style={s`text-xs text-blue-600 font-semibold mt-1`}>Home</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={s`items-center py-2`}>
            <Ionicons name="store" size={26} color="#9ca3af" />
            <Text style={s`text-xs text-gray-500 mt-1`}>Merchant</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={s`w-14 h-14 bg-blue-600 rounded-full items-center justify-center -mt-6 shadow-xl`}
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
=======
      
      {/* Floating Navigation Bar - Using your navbar component */}
      <Navbar 
        activePage={activePage} 
        onNavigate={handleNavigate} 
      />
    </SafeAreaView>
>>>>>>> 264a5d538be71c847b255a7caf5751d0afba4bb6
  );
}