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
import StatusBar from '../components/statusbar';
import s from 'twrnc';

type WelcomeNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'PersonalDetails'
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
        <View style={s`flex-row items-center justify-between `}>
          <TouchableOpacity
            style={s`w-8 h-12 items-center justify-center`}
            onPress={() => navigation.goBack()}
          >
            <Text style={s`text-3xl text-gray-700`}>‹</Text>
          </TouchableOpacity>

          <View style={s`items-center`}>
            <Image
              source={require('../assets/wepay.png')}
              style={{ width: 150, height: 135, resizeMode: 'contain' }}
            />
          </View>
          <View style={s`w-8`} />
        </View>

        {/* Illustration Section */}
        <View style={s`flex-1 items-center justify-center px-6 my-8`}>
          <Image
            source={require('../assets/pd.png')}
            style={{ width: 800, height: 350, resizeMode: 'contain' }}
          />
        </View>

        <View style={s`items-center px-6`}>
          <Text style={s`text-2xl font-bold text-gray-900 mb-2`}>
            Verification Complete
          </Text>
          <Text style={s`text-base text-gray-500 text-center`}>
            Your credentials has been successfully verified. Please proceed to
            complete your personal details.
          </Text>
        </View>

        {/* Bottom CTA Section */}
        <View style={s`px-6 pb-25 mt-20`}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={s`bg-[#17B897] rounded-xl py-4`}
            onPress={() => navigation.navigate('Onboard')}
          >
            <Text style={s`text-white text-center text-lg font-semibold`}>
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
