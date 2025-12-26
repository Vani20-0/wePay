import React from 'react';
import s from 'twrnc';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function ProfilePage() {
  return (
    <View style={s`flex-1 bg-gray-50`}>
      <ScrollView>

        {/* Header */}
        <View style={s`bg-gradient-to-br from-blue-200 to-blue-300 px-6 pt-6 pb-8 rounded-b-3xl`}>
          <View style={s`flex-row items-center gap-3 mb-4`}>
            <View style={s`w-10 h-10 bg-white rounded-full items-center justify-center`}>
              <Icon name="person" color="#60a5fa" size={24} />
            </View>
            <Text style={s`text-xl font-semibold text-gray-800`}>Profile</Text>
          </View>

          {/* Profile Card */}
          <View style={s`bg-white rounded-3xl p-6 shadow-lg`}>
            <View style={s`flex-row items-center gap-4 mb-6`}>
              <View style={s`w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full items-center justify-center`}>
                <Icon name="person" color="white" size={32} />
              </View>
              <View>
                <Text style={s`text-lg font-bold text-gray-800`}>Shubham Yadav</Text>
                <Text style={s`text-sm text-gray-500`}>hello123@gmail.com</Text>
              </View>
            </View>

            {/* Stats */}
            <View style={s`flex-row justify-around gap-4`}>
              <View style={s`items-center`}>
                <Text style={s`text-2xl font-bold text-gray-800`}>156</Text>
                <Text style={s`text-xs text-gray-500`}>transactions</Text>
              </View>
              <View style={s`items-center`}>
                <Text style={s`text-2xl font-bold text-blue-500`}>2.1k</Text>
                <Text style={s`text-xs text-gray-500`}>received</Text>
              </View>
              <View style={s`items-center`}>
                <Text style={s`text-2xl font-bold text-red-500`}>5.6k</Text>
                <Text style={s`text-xs text-gray-500`}>sent</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        <View style={s`px-6 py-6 gap-6`}>
          {/* Account Section */}
          <View>
            <Text style={s`text-sm font-semibold text-gray-500 mb-3`}>Account</Text>
            <View style={s`bg-white rounded-2xl shadow-sm overflow-hidden`}>
              <TouchableOpacity style={s`flex-row items-center justify-between p-4`}>
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Icon name="person-outline" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Personal information</Text>
                    <Text style={s`text-xs text-gray-500`}>Name, Phone number, email</Text>
                  </View>
                </View>
                <Icon name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              <TouchableOpacity style={s`flex-row items-center justify-between p-4`}>
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Icon name="credit-card" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Payment method</Text>
                    <Text style={s`text-xs text-gray-500`}>Manage bank accounts</Text>
                  </View>
                </View>
                <Icon name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              <TouchableOpacity style={s`flex-row items-center justify-between p-4`}>
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Icon name="security" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Security and Privacy</Text>
                    <Text style={s`text-xs text-gray-500`}>PIN, biometrics, passwords</Text>
                  </View>
                </View>
                <Icon name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>
            </View>
          </View>

          {/* App Section */}
          <View>
            <Text style={s`text-sm font-semibold text-gray-500 mb-3`}>App</Text>
            <View style={s`bg-white rounded-2xl shadow-sm overflow-hidden`}>
              <TouchableOpacity style={s`flex-row items-center justify-between p-4`}>
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Icon name="notifications-none" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Notifications</Text>
                    <Text style={s`text-xs text-gray-500`}>Manage alerts and preferences</Text>
                  </View>
                </View>
                <Icon name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              <TouchableOpacity style={s`flex-row items-center justify-between p-4`}>
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Icon name="settings" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>App Settings</Text>
                    <Text style={s`text-xs text-gray-500`}>Preferences and configurations</Text>
                  </View>
                </View>
                <Icon name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}