import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../MainStack';
import { Switch as RNSwitch } from 'react-native-switch';
import s from 'twrnc';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Security'>;

const Security = () => {
  const navigation = useNavigation<NavProp>();
  const [biometricLogin, setBiometricLogin] = useState(false);
  const [biometricTransaction, setBiometricTransaction] = useState(false);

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

      <ScrollView style={s`flex-1`} contentContainerStyle={s`pb-6`}>
        {/* MPIN */}
        <View style={s`px-5 `}>
          <Text style={s`text-base font-semibold text-gray-800 mb-1`}>
            MPIN
          </Text>
          <TouchableOpacity
            style={s`bg-gray-100 rounded-xl p-4 flex-row items-center `}
            activeOpacity={0.7}
          >
            <View
              style={s`w-12 h-12 bg-[#CFF7EB] rounded-full items-center justify-center mr-4`}
            >
              <Ionicons name="key-outline" size={24} color="#1cc29f" />
            </View>
            <View style={s`flex-1`}>
              <Text style={s`text-base font-semibold text-gray-900`}>
                Change MPIN
              </Text>
              <Text style={s`text-sm text-gray-500 mt-1`}>
                Update your 4-digit MPIN
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Password */}
        <View style={s`mt-3 px-5`}>
          <Text style={s`text-base font-semibold text-gray-800 mb-1`}>
            Password
          </Text>
          <TouchableOpacity
            style={s`bg-gray-100 rounded-xl p-4 flex-row items-center `}
            activeOpacity={0.7}
          >
            <View
              style={s`w-12 h-12 bg-[#CFF7EB] rounded-full items-center justify-center mr-4`}
            >
              <Ionicons name="lock-closed-outline" size={24} color="#1cc29f" />
            </View>
            <View style={s`flex-1`}>
              <Text style={s`text-base font-semibold text-gray-900`}>
                Change Password
              </Text>
              <Text style={s`text-sm text-gray-500 mt-1`}>
                Update your account password
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Biometric */}
        <View style={s`mt-3 px-5`}>
          <Text style={s`text-base font-semibold text-gray-800 mb-1`}>
            Biometric
          </Text>
          <View style={s`bg-gray-100 rounded-xl `}>
            {/* Biometrics for Login */}
            <View
              style={s`p-4 flex-row items-center justify-between border-b border-gray-200`}
            >
              <View style={s`flex-row items-center flex-1 mr-4`}>
                <View
                  style={s`w-10 h-10 bg-[#CFF7EB] rounded-full items-center justify-center mr-3`}
                >
                  <Ionicons
                    name="finger-print-outline"
                    size={22}
                    color="#1cc29f"
                  />
                </View>
                <View style={s`flex-1`}>
                  <Text style={s`text-base font-semibold text-gray-900`}>
                    Biometrics for Login
                  </Text>
                  <Text style={s`text-sm text-gray-500 mt-1`}>
                    Use fingerprint or face ID to login
                  </Text>
                </View>
              </View>
              <RNSwitch
                value={biometricLogin}
                onValueChange={setBiometricLogin}
                circleSize={25}
                barHeight={30}
                backgroundActive="#1cc29f"
                backgroundInactive="#d1d5db"
                circleBorderWidth={0}
                switchWidthMultiplier={2.4}
                circleActiveColor="#ffffff"
                circleInActiveColor="#ffffff"
                changeValueImmediately
                renderInsideCircle={() => null}
                activeText="" // Add this
                inActiveText=""
              />
            </View>

            {/* Biometrics for Transaction */}
            <View style={s`p-4 flex-row items-center justify-between`}>
              <View style={s`flex-row items-center flex-1 mr-4`}>
                <View
                  style={s`w-10 h-10 bg-[#CFF7EB] rounded-full items-center justify-center mr-3`}
                >
                  <Ionicons name="wallet-outline" size={22} color="#1cc29f" />
                </View>
                <View style={s`flex-1`}>
                  <Text style={s`text-base font-semibold text-gray-900`}>
                    Biometrics for Transaction
                  </Text>
                  <Text style={s`text-sm text-gray-500 mt-1`}>
                    Verify transactions with biometrics
                  </Text>
                </View>
              </View>
              <RNSwitch
                value={biometricTransaction}
                onValueChange={setBiometricTransaction}
                circleSize={25}
                barHeight={30}
                backgroundActive="#1cc29f"
                backgroundInactive="#d1d5db"
                circleBorderWidth={0}
                switchWidthMultiplier={2.4}
                circleActiveColor="#ffffff"
                circleInActiveColor="#ffffff"
                changeValueImmediately
                renderInsideCircle={() => null}
                activeText="" // Add this
                inActiveText=""
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Security;
