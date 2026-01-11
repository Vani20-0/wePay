import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import s from 'twrnc';
import { RootStackParamList } from './MainStack';
import { WithNavbar } from '../components/WithNavbar';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Statement'>;

const StatementCard = ({ merchant, amount, date, balance, isPositive }) => (
  <View style={s`bg-white rounded-2xl p-4 mb-3 shadow-sm`}>
    <View style={s`flex-row justify-between items-start`}>
      <View style={s`flex-1`}>
        <View style={s`flex-row items-center mb-1`}>
          <View style={s`w-8 h-8 bg-gray-100 rounded-full items-center justify-center mr-3`}>
            <Text style={s`text-gray-600 text-sm font-semibold`}>
              {merchant.charAt(0)}
            </Text>
          </View>
          <View style={s`flex-1`}>
            <Text style={s`text-gray-800 font-semibold text-base`} numberOfLines={2}>
              {merchant}
            </Text>
            <Text style={s`text-gray-500 text-xs mt-0.5`}>{date}</Text>
          </View>
        </View>
      </View>
      <Text style={s`${isPositive ? 'text-green-600' : 'text-red-600'} font-bold text-lg`}>
        {isPositive ? '+' : '-'} रु{amount}
      </Text>
    </View>

    <View style={s`mt-3 pt-3 border-t border-gray-100`}>
      <Text style={s`text-gray-500 text-xs`}>
        BALANCE: <Text style={s`text-gray-700 font-semibold`}>रु {balance}</Text>
      </Text>
    </View>
  </View>
);

export default function Statement() {
  const navigation = useNavigation<NavProp>();
  const [selectedPeriod, setSelectedPeriod] = useState('7 days');
  const [showBalance, setShowBalance] = useState(false);

  const balanceAmount = 'रु2,980';

  const today = new Date();

  // Original statements with real dates
  const allStatements = [
    {
      id: 1,
      merchant: 'Paid for Himalayan Java Coffee',
      amount: '385',
      balance: '2,615',
      isPositive: false,
      dateObj: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1)
    },
    {
      id: 2,
      merchant: 'Received from DIGITAL VENTURES PVT LTD',
      amount: '750',
      balance: '3,000',
      isPositive: true,
      dateObj: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3)
    },
    {
      id: 3,
      merchant: 'Paid for SPARKLE Wholesales & LIQUORS',
      amount: '812',
      balance: '2,188',
      isPositive: false,
      dateObj: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 8)
    },
    {
      id: 4,
      merchant: 'Paid for Urban Cafe & Restaurant',
      amount: '450',
      balance: '1,738',
      isPositive: false,
      dateObj: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 15)
    },
    {
      id: 5,
      merchant: 'Received from Tech Solutions Ltd',
      amount: '1,200',
      balance: '2,938',
      isPositive: true,
      dateObj: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 25)
    }
  ];

  // Function to filter statements based on selectedPeriod
  const filteredStatements = allStatements.filter((s) => {
    const days = parseInt(selectedPeriod.split(' ')[0], 10);
    const diffTime = today.getTime() - s.dateObj.getTime();
    const diffDays = diffTime / (1000 * 3600 * 24);
    return diffDays <= days;
  });

  // Format date to readable string like 'TUE, SEP 18'
  const formatDate = (d: Date) => {
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();
  };

  return (
    <WithNavbar scrollEnabled={false}>
    <SafeAreaView style={s`flex-1 bg-gray-50`}>
      {/* Header */}
      <ScrollView>
      <View style={s`bg-[#2C4A6B] pb-28 pt-4 rounded-b-2xl`}>
        <View style={s`flex-row items-center justify-between px-4 mb-6`}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={26} color="#fff" />
          </TouchableOpacity>

          <Text style={s`text-white text-lg font-semibold`}>Statement</Text>

          <View style={s`flex-row`}>
            <TouchableOpacity style={s`mr-4`}>
              <Ionicons name="share-social-outline" size={26} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="document-text-outline" size={26} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance Card */}
        <View style={s`mx-4 bg-white rounded-xl p-4 border border-white/20`}>
          <Text style={s`text-[#2f4663] text-xs font-medium mb-1`}>Balance</Text>
          <View style={s`flex-row items-center justify-between`}>
            <View style={s`flex-row items-center`}>
              <Ionicons name="wallet-outline" size={24} color="#2f4663" style={s`mr-2`} />
              <Text style={s`text-[#2f4663] text-2xl font-bold`}>
                {showBalance ? balanceAmount : 'XXXX'}
              </Text>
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
      </View>

      {/* Period Filter */}
      <View style={s`px-4 -mt-16 mb-4`}>
        <View style={s`bg-white rounded-xl p-2 flex-row shadow-md`}>
          {['7 days', '14 days', '30 days'].map((period) => (
            <TouchableOpacity
              key={period}
              onPress={() => setSelectedPeriod(period)}
              style={s`flex-1 py-2 rounded-lg ${
                selectedPeriod === period ? 'bg-[#50c1a6]' : ''
              }`}
            >
              <Text
                style={s`text-center font-medium ${
                  selectedPeriod === period ? 'text-white' : 'text-gray-600'
                }`}
              >
                {period}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={s`w-10 items-center justify-center`}>
            <Ionicons name="filter-outline" size={18} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Statements */}
      <ScrollView style={s`flex-1 px-4`} showsVerticalScrollIndicator={false}>
        {filteredStatements.map((statement) => (
          <StatementCard
            key={statement.id}
            {...statement}
            date={formatDate(statement.dateObj)}
          />
        ))}
        <View style={s`h-4`} />
      </ScrollView>
    </ScrollView>
    </SafeAreaView>
    </WithNavbar>
  );
}
