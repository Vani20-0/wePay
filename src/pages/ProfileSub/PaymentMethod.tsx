import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../MainStack';
import { Switch as RNSwitch } from 'react-native-switch';
import s from 'twrnc';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Personalinfo'>;

const PaymentMethod = () => {
  const navigation = useNavigation<NavProp>();

  return (
    <SafeAreaView style={s`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={s`flex-row items-center justify-between px-5 py-3`}>
        <TouchableOpacity
          style={s`w-8 h-12 items-center justify-center`}
          onPress={() => navigation.goBack()}
        >
          <Text style={s`text-3xl text-gray-600`}>‹</Text>
        </TouchableOpacity>

        <Image
          source={require('../../assets/wepay2.png')}
          style={{ width: 100, height: 80, resizeMode: 'contain' }}
        />

        <View style={s`w-8`} />
      </View>

      {/* Bank Account Section */}
      <View style={s`px-5 mt-4`}>
        <Text style={s`font-semibold text-gray-800 mb-1`}>Bank Account</Text>
        <View style={s`bg-gray-100 rounded-3xl p-4 mt-1`}>
          <View style={s`flex-row items-center justify-between`}>
            <View style={s`flex-row items-center flex-1`}>
              <View
                style={s`w-12 h-12 bg-green-100 rounded-full items-center justify-center mr-4`}
              >
                <Ionicons name="business-outline" size={24} color="#15803d" />
              </View>
              <View style={s`flex-1`}>
                <Text style={s`text-base text-gray-800 font-medium`}>
                  Chase Bank
                </Text>
                <Text style={s`text-sm text-gray-500`}>Account •••• 4567</Text>
              </View>
            </View>
            <TouchableOpacity
              style={s`w-8 h-8 items-center justify-center`}
              onPress={() => console.log('More options')}
            >
              <Ionicons name="ellipsis-vertical" size={20} color="#4B5563" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={s`mt-4 py-3 border-2 border-gray-200 rounded-3xl bg-white flex-row items-center justify-center`}
          onPress={() => console.log('Link new bank account')}
        >
          <Ionicons
            name="add-outline"
            size={20}
            color="#4B5563"
            style={s`mr-2`}
          />
          <Text style={s`text-gray-700 text-base text-center font-medium`}>
            Link New Bank Account
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default PaymentMethod;
