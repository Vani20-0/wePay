import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import s from 'twrnc';

type WelcomeNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Welcome'
>;

export default function Welcome() {
    const navigation = useNavigation<WelcomeNavProp>();
  return (
    <SafeAreaView style={s`flex-1 bg-white`}>
      <ScrollView
        contentContainerStyle={s`flex-grow`}
        showsVerticalScrollIndicator={false}
      >

        {/* Logo Section */}
        <View style={s`items-center mt-8`}>
          <Image
            source={require('../assets/wepay.png')}
            style={{ width: 110, height: 110, resizeMode: 'contain' }}
          />
        </View>

        {/* Illustration Section */}
        <View style={s`flex-1 items-center justify-center px-6 my-8`}>
          <Image
            // source={require('../assets/onboard-illustration.png')}
            style={{ width: '100%', height: 240, resizeMode: 'contain' }}
          />
        </View>

        {/* Bottom CTA Section */}
        <View style={s`px-6 pb-25`}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={s`bg-[#17B897] rounded-xl py-4`}
            onPress={() => navigation.navigate('Onboard')}
          >
            <Text style={s`text-white text-center text-lg font-semibold`}>
              Create New Account
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Onboard')}>
            <Text style={s`text-center text-gray-600 mt-6`}>
              I already have an account
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Text style={s`text-center text-gray-600 mt-6`}>
              Deal with this for today
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
