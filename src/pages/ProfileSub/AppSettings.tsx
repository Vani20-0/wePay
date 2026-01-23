import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { RootStackParamList } from '../MainStack';
import { Switch as RNSwitch } from 'react-native-switch';
import s from 'twrnc';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'AppSettings'>;

const AppSettings = () => {
  const navigation = useNavigation<NavProp>();

  const [darkMode, setDarkMode] = useState(false);
  const [autoUpdate, setAutoUpdate] = useState(true);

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
        {/* Appearance */}
        <View style={s`px-5 mt-2`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Appearance</Text>

          <View style={s`bg-gray-100 rounded-xl`}>
            {/* Dark Mode */}
            <View
              style={s`p-4 flex-row items-center justify-between border-b border-gray-200`}
            >
              <View style={s`flex-row items-center flex-1 mr-4`}>
                <View
                  style={s`w-10 h-10 bg-[#CFF7EB] rounded-full items-center justify-center mr-3`}
                >
                  <Ionicons name="moon-outline" size={22} color="#1cc29f" />
                </View>

                <View style={s`flex-1`}>
                  <Text style={s`font-semibold text-gray-900`}>Dark Mode</Text>
                  <Text style={s`text-sm text-gray-500 mt-1`}>
                    Use dark theme
                  </Text>
                </View>
              </View>

              <RNSwitch
                value={darkMode}
                onValueChange={setDarkMode}
                circleSize={25}
                barHeight={30}
                backgroundActive="#1cc29f"
                backgroundInactive="#d1d5db"
                circleBorderWidth={0}
                switchWidthMultiplier={2.4}
                circleActiveColor="#ffffff"
                circleInActiveColor="#ffffff"
                renderInsideCircle={() => null}
                activeText=""
                inActiveText=""
              />
            </View>

            {/* Language */}
            <TouchableOpacity
              style={s`p-4 flex-row items-center`}
              activeOpacity={0.7}
            >
              <View
                style={s`w-10 h-10 bg-[#CFF7EB] rounded-full items-center justify-center mr-3`}
              >
                <Ionicons name="language-outline" size={22} color="#1cc29f" />
              </View>

              <View style={s`flex-1`}>
                <Text style={s`font-semibold text-gray-900`}>Language</Text>
                <Text style={s`text-sm text-gray-500 mt-1`}>English (US)</Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </TouchableOpacity>
          </View>
        </View>

        {/* App Preferences */}
        <View style={s`mt-4 px-5`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>
            App Preferences
          </Text>

          <View style={s`bg-gray-100 rounded-xl`}>
            <View style={s`p-4 flex-row items-center justify-between`}>
              <View style={s`flex-row items-center flex-1 mr-4`}>
                <View
                  style={s`w-10 h-10 bg-[#CFF7EB] rounded-full items-center justify-center mr-3`}
                >
                  <Ionicons
                    name="phone-portrait-outline"
                    size={22}
                    color="#1cc29f"
                  />
                </View>

                <View style={s`flex-1`}>
                  <Text style={s`font-semibold text-gray-900`}>
                    Auto Update
                  </Text>
                  <Text style={s`text-sm text-gray-500 mt-1`}>
                    Update app automatically
                  </Text>
                </View>
              </View>

              <RNSwitch
                value={autoUpdate}
                onValueChange={setAutoUpdate}
                circleSize={25}
                barHeight={30}
                backgroundActive="#1cc29f"
                backgroundInactive="#d1d5db"
                circleBorderWidth={0}
                switchWidthMultiplier={2.4}
                circleActiveColor="#ffffff"
                circleInActiveColor="#ffffff"
                renderInsideCircle={() => null}
                activeText=""
                inActiveText=""
              />
            </View>
          </View>
        </View>

        {/* Data Management */}
        <View style={s`mt-4 px-5`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>
            Data Management
          </Text>

          <View style={s`bg-gray-100 rounded-xl`}>
            <Pressable
              style={s`p-4 flex-row items-center justify-between`}
              android_ripple={{ color: '#e5e7eb' }}
            >
              <View>
                <Text style={s`font-semibold text-gray-900`}>
                  Download Data
                </Text>
                <Text style={s`text-sm text-gray-500 mt-1`}>
                  Export your information
                </Text>
              </View>

              <View style={s`px-4 py-2 bg-[#CFF7EB] rounded-lg`}>
                <Text style={s`text-sm text-[#1cc29f]`}>Export</Text>
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AppSettings;
