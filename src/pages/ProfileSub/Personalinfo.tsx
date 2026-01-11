import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../MainStack';
import { Switch as RNSwitch } from 'react-native-switch';
import s from 'twrnc';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Personalinfo'>;

const Personalinfo = () => {
  const navigation = useNavigation<NavProp>();

  const [fullName, setFullName] = useState('John Doe');

  const [email, setemail] = useState('hello@gmail.com');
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

      <View style={s`flex gap-4 items-center mb-2`}>
        <View
          style={s`w-16 h-16 bg-gray-600 rounded-full items-center justify-center`}
        >
          <Ionicons name="person" color="white" size={32} />
        </View>
        <TouchableOpacity
          style={s`px-4 py-2 bg-[#5DB9A0] rounded-full`}
          onPress={() => console.log('Change photo')}
        >
          <Text style={s`text-white text-sm font-medium`}>Change Photo</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={s`flex-1`} contentContainerStyle={s`pb-6`}>
        <View style={s`px-5`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Full Name</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="person-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-gray-900 text-base`}
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>
            E-mail address
          </Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="mail-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-gray-900 text-base`}
                placeholder="Enter your full name"
                value={email}
                onChangeText={setemail}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Phone Number</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="call-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-gray-900 text-base`}
                placeholder="Enter your full name"
                value="9876543210"
                // onChangeText={setemail}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Address</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="map-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-gray-900 text-base`}
                placeholder="Enter your full name"
                value="abc road"
                // onChangeText={setemail}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={s`m-4 mt-6 px-4 py-4 bg-[#5DB9A0] rounded-full`}
          onPress={() => console.log('Save changes')}
        >
          <Text style={s`text-white text-sm text-center font-medium`}>
            Save changes
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Personalinfo;
