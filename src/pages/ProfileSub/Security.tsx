import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Modal,
  TextInput,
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
  const [modalVisible, setModalVisible] = useState(false);
  const [mode, setMode] = useState<'mpin' | 'password'>('mpin');

  const [currentValue, setCurrentValue] = useState('');
  const [newValue, setNewValue] = useState('');
  const [confirmValue, setConfirmValue] = useState('');
  const [secureEntry, setSecureEntry] = useState(true);
  const [successVisible, setSuccessVisible] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const isMatch =
    mode === 'mpin'
      ? newValue.length === 4 &&
        confirmValue.length === 4 &&
        newValue === confirmValue
      : newValue.length > 0 && newValue === confirmValue;

  const isValid =
    currentValue.length > 0 && // current MPIN/password must be filled
    newValue.length > 0 && // new password/MPIN must have something
    confirmValue.length > 0 && // confirm must have something
    newValue === confirmValue && // new & confirm must match
    (mode === 'mpin'
      ? newValue.length === 4 && confirmValue.length === 4
      : true);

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
        <View style={s`px-5 mt-2`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>MPIN</Text>
          <TouchableOpacity
            style={s`bg-gray-100 rounded-xl p-4 flex-row items-center`}
            activeOpacity={0.7}
            onPress={() => {
              setMode('mpin');
              setModalVisible(true);
            }}
          >
            <View
              style={s`w-12 h-12 bg-[#CFF7EB] rounded-full items-center justify-center mr-4`}
            >
              <Ionicons name="key-outline" size={24} color="#1cc29f" />
            </View>
            <View style={s`flex-1 `}>
              <Text style={s`font-semibold text-gray-900`}>Change MPIN</Text>
              <Text style={s`text-sm text-gray-500 mt-1`}>
                Update your 4-digit MPIN
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Password */}
        <View style={s`mt-4 px-5`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Password</Text>
          <TouchableOpacity
            style={s`bg-gray-100 rounded-xl p-4 flex-row items-center`}
            activeOpacity={0.7}
            onPress={() => {
              setMode('password');
              setModalVisible(true);
            }}
          >
            <View
              style={s`w-12 h-12 bg-[#CFF7EB] rounded-full items-center justify-center mr-4`}
            >
              <Ionicons name="lock-closed-outline" size={24} color="#1cc29f" />
            </View>
            <View style={s`flex-1`}>
              <Text style={s`font-semibold text-gray-900`}>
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
        <View style={s`mt-4 px-5`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Biometric</Text>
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
                  <Text style={s`font-semibold text-gray-900`}>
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
                  <Text style={s`font-semibold text-gray-900`}>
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
      <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={s`flex-1 bg-black/40 justify-center items-center`}>
          <View style={s`bg-white w-80 p-6 rounded-2xl`}>
            <Text style={s`text-lg font-semibold text-center text-gray-800`}>
              {mode === 'mpin' ? 'Change MPIN' : 'Change Password'}
            </Text>

            {/* CURRENT */}
            <View style={s`mt-4`}>
              <Text style={s`text-sm font-medium text-gray-700 mb-1 ml-1`}>
                {mode === 'mpin' ? 'Current MPIN' : 'Current Password'}
              </Text>

              <View
                style={s`bg-gray-100 rounded-2xl flex-row items-center px-5 py-4`}
              >
                <TextInput
                  style={s`flex-1 text-black text-base`}
                  secureTextEntry={secureEntry}
                  value={currentValue}
                  onChangeText={setCurrentValue}
                  keyboardType={mode === 'mpin' ? 'number-pad' : 'default'}
                  maxLength={mode === 'mpin' ? 4 : undefined}
                />

                <TouchableOpacity onPress={() => setSecureEntry(!secureEntry)}>
                  <Ionicons
                    name={secureEntry ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#6b7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* NEW */}
            <View style={s`mt-3`}>
              <Text style={s`text-sm font-medium text-gray-700 mb-1 ml-1`}>
                {mode === 'mpin' ? 'New MPIN' : 'New Password'}
              </Text>

              <View
                style={s`bg-gray-100 rounded-2xl flex-row items-center px-5 py-4`}
              >
                <TextInput
                  style={s`flex-1 text-black text-base`}
                  secureTextEntry={secureEntry}
                  value={newValue}
                  onChangeText={setNewValue}
                  keyboardType={mode === 'mpin' ? 'number-pad' : 'default'}
                  maxLength={mode === 'mpin' ? 4 : undefined}
                />

                <TouchableOpacity onPress={() => setSecureEntry(!secureEntry)}>
                  <Ionicons
                    name={secureEntry ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#6b7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* CONFIRM */}
            <View style={s`mt-3`}>
              <Text style={s`text-sm font-medium text-gray-700 mb-1 ml-1`}>
                {mode === 'mpin' ? 'Confirm New MPIN' : 'Confirm New Password'}
              </Text>

              <View
                style={s`bg-gray-100 rounded-2xl flex-row items-center px-5 py-4 ${
                  confirmValue.length > 0 && !isMatch
                    ? 'border border-red-400'
                    : ''
                }`}
              >
                <TextInput
                  style={s`flex-1 text-black text-base`}
                  secureTextEntry={secureEntry} // Eye toggle works for both
                  value={confirmValue}
                  onChangeText={text => {
                    if (mode === 'mpin') {
                      // Only allow numbers, max 4 digits
                      const filtered = text.replace(/[^0-9]/g, '');
                      if (filtered.length <= 4) setConfirmValue(filtered);
                    } else {
                      // For password, allow anything
                      setConfirmValue(text);
                    }
                  }}
                  keyboardType={mode === 'mpin' ? 'number-pad' : 'default'}
                  maxLength={mode === 'mpin' ? 4 : undefined}
                />

                <TouchableOpacity onPress={() => setSecureEntry(!secureEntry)}>
                  <Ionicons
                    name={secureEntry ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color="#6b7280"
                  />
                </TouchableOpacity>
              </View>

              {confirmValue.length > 0 && !isMatch && (
                <Text style={s`text-xs text-red-500 mt-1 ml-1`}>
                  {mode === 'mpin'
                    ? 'MPIN does not match'
                    : 'Password does not match'}
                </Text>
              )}
            </View>

            {/* ACTIONS */}
            <View style={s`flex-row mt-5`}>
              <TouchableOpacity
                style={s`flex-1 py-3 mr-2 bg-gray-200 rounded-full`}
                onPress={() => setModalVisible(false)}
              >
                <Text style={s`text-center text-gray-700 font-medium`}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={!isMatch && !isValid}
                style={s`flex-1 py-3 ml-2 rounded-full ${
                  isMatch ? 'bg-[#5DB9A0]' : 'bg-gray-300'
                }`}
                onPress={() => {
                  // Close modal
                  setModalVisible(false);

                  // Reset fields
                  setCurrentValue('');
                  setNewValue('');
                  setConfirmValue('');
                  setSecureEntry(true);

                  // Set success message
                  setSuccessMessage(
                    mode === 'mpin'
                      ? 'MPIN changed successfully'
                      : 'Password changed successfully',
                  );
                  setSuccessVisible(true);

                  // Auto-hide after 2 seconds
                  setTimeout(() => setSuccessVisible(false), 2000);
                }}
              >
                <Text style={s`text-center text-white font-medium`}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {successVisible && (
        <View
          style={s`absolute inset-0 justify-center items-center bg-black/20`}
        >
          <View style={s`bg-white px-12 py-8 rounded-2xl shadow-lg`}>
            <Text style={s`text-[#1cc29f] text-base font-semibold text-center`}>
              {successMessage}
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Security;
