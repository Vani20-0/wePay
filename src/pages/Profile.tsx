import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/MaterialIcons';
import { useProfile } from '../services/ProfileContext';
import { formatNumber } from '../utils/formatNumber';
import s from 'twrnc';
import { Navbar } from '../components/navbar';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

export default function ProfilePage() {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { profile, loading, error, refreshProfile } = useProfile();
  const [activePage, setActivePage] = useState('Profile');
  const onRefresh = () => {
    refreshProfile();
  };

  // Navigation handler for navbar
  const handleNavigate = (pageId: string) => {
    setActivePage(pageId);
    
    // Navigate to different screens based on navbar item
    switch (pageId) {
      case 'home':
        navigation.navigate('Home');
        break;
      case 'stats':
        // If you have a Stats screen, navigate to it
        // navigation.navigate('Stats');
        // If not, stay on profile
        break;
      case 'cards':
        // If you have a Cards screen, navigate to it
        // navigation.navigate('Cards');
        // If not, stay on profile
        break;
      case 'Profile':
        break;
    }
  };

  const handleKYCPress = () => {
    if (profile?.kycVerified) {
      console.log('Navigate to KYC details/status');
      // Navigate to KYC status page
    } else {
      console.log('Navigate to KYC form');
      // Navigate to KYC verification form
    }
  };

  // Show loading state
  if (loading && !profile) {
    return (
      <SafeAreaView style={s`flex-1 bg-gray-50`}>
        <View style={s`flex-1 items-center justify-center`}>
          <ActivityIndicator size="large" color="#3b82f6" />
          <Text style={s`mt-4 text-gray-600`}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Show error state
  if (error) {
    return (
      <SafeAreaView style={s`flex-1 bg-gray-50`}>
        <View style={s`flex-1 items-center justify-center px-6`}>
          <Ionicons name="error-outline" size={60} color="#ef4444" />
          <Text style={s`mt-4 text-lg text-gray-800 font-semibold`}>Something went wrong</Text>
          <Text style={s`mt-2 text-gray-600 text-center`}>{error}</Text>
          <TouchableOpacity 
            onPress={refreshProfile}
            style={s`mt-6 bg-blue-500 px-6 py-3 rounded-full`}
          >
            <Text style={s`text-white font-semibold`}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s`flex-1 bg-gray-50`}>
      <StatusBar backgroundColor="#dbeafe" barStyle="dark-content" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s`pb-24`} // Add padding for navbar
        refreshControl={
          <RefreshControl
            refreshing={loading && !!profile}
            onRefresh={onRefresh}
            colors={['#3b82f6']}
            tintColor="#3b82f6"
          />
        }
      >
        {/* Header with back button */}
        <View style={s`bg-blue-100 px-6 pt-6 pb-8 rounded-b-3xl`}>
          <View style={s`flex-row items-center gap-3 mb-4`}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View style={s`w-10 h-10 bg-white rounded-full items-center justify-center`}>
                <Ionicons name="chevron-left" color="#1c7cf9ff" size={20} />
              </View>
            </TouchableOpacity>
            <Text style={s`text-xl font-semibold text-gray-800`}>Profile</Text>
          </View>

          {/* Profile Card */}
          <View style={s`bg-white rounded-3xl p-6 shadow-lg`}>
            <View style={s`flex-row items-center gap-4 mb-6`}>
              <View style={s`w-16 h-16 bg-blue-500 rounded-full items-center justify-center`}>
                <Ionicons name="person" color="white" size={32} />
              </View>
              <View style={s`flex-1`}>
                <View style={s`flex-row items-center gap-2`}>
                  <Text style={s`text-lg font-bold text-gray-800`}>
                    {profile?.name || 'Loading...'}
                  </Text>
                  {/* KYC Verification Badge */}
                  {profile?.kycVerified && (
                    <View style={s`bg-green-400 rounded-full p-1`}>
                      <Ionicons name="check" color="white" size={14} />
                    </View>
                  )}
                </View>
                <Text style={s`text-sm text-gray-500`}>
                  {profile?.email || 'loading...@gmail.com'}
                </Text>
                {/* KYC Status Badge */}
                {!profile?.kycVerified && (
                  <TouchableOpacity 
                    style={s`flex-row items-center gap-1 mt-2`}
                    onPress={handleKYCPress}
                  >
                    <Ionicons name="info" color="#f59e0b" size={14} />
                    <Text style={s`text-xs text-amber-600 font-medium`}>
                      Verify your identity
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Stats */}
            <View style={s`flex-row justify-around gap-4`}>
              <View style={s`items-center`}>
                <Text style={s`text-xl font-bold text-gray-800`}>
                  {profile?.stats?.transactions || '0'}
                </Text>
                <Text style={s`text-xs text-gray-500`}>transactions</Text>
              </View>
              <View style={s`items-center`}>
                <Text style={s`text-xl font-bold text-green-600`}>
                  {formatNumber(profile?.stats?.received) || '0'}
                </Text>
                <Text style={s`text-xs text-gray-500`}>received</Text>
              </View>
              <View style={s`items-center`}>
                <Text style={s`text-xl font-bold text-red-500`}>
                  {formatNumber(profile?.stats?.sent) || '0'}
                </Text>
                <Text style={s`text-xs text-gray-500`}>sent</Text>
              </View>
            </View>
          </View>
        </View>

        {/* KYC Alert Banner - Shows only if not verified */}
        {!profile?.kycVerified && (
          <View style={s`mx-6 mt-4`}>
            <TouchableOpacity 
              style={s`bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex-row items-center gap-3`}
              onPress={handleKYCPress}
            >
              <View style={s`w-12 h-12 bg-amber-100 rounded-full items-center justify-center`}>
                <Ionicons name="shield" color="#f59e0b" size={24} />
              </View>
              <View style={s`flex-1`}>
                <Text style={s`font-semibold text-gray-800`}>Complete KYC Verification</Text>
                <Text style={s`text-xs text-gray-600 mt-1`}>
                  Unlock all features and increase your limits
                </Text>
              </View>
              <Ionicons name="chevron-right" color="#9ca3af" size={20} />
            </TouchableOpacity>
          </View>
        )}

        {/* Menu Sections */}
        <View style={s`px-6 py-6 gap-6`}>
          {/* Account Section */}
          <View>
            <Text style={s`text-sm font-semibold text-gray-500 mb-3`}>Account</Text>
            <View style={s`bg-white rounded-2xl shadow-sm overflow-hidden`}>
              <TouchableOpacity 
                style={s`flex-row items-center justify-between p-4`}
                onPress={() => console.log('Navigate to Personal Info')}
              >
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Ionicons name="person-outline" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Personal information</Text>
                    <Text style={s`text-xs text-gray-500 mt-1`}>
                      Name, e-mail, Phone Number
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              {/* KYC Verification Menu Item */}
              <TouchableOpacity 
                style={s`flex-row items-center justify-between p-4`}
                onPress={handleKYCPress}
              >
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 ${profile?.kycVerified ? 'bg-green-100' : 'bg-amber-100'} rounded-full items-center justify-center`}>
                    <Ionicons 
                      name={profile?.kycVerified ? "verified-user" : "shield"} 
                      color={profile?.kycVerified ? "#10b981" : "#f59e0b"} 
                      size={24} 
                    />
                  </View>
                  <View>
                    <View style={s`flex-row items-center gap-2`}>
                      <Text style={s`font-semibold text-gray-800`}>Identity Verification</Text>
                      {profile?.kycVerified && (
                        <View style={s`bg-green-100 px-2 py-0.5 rounded-full`}>
                          <Text style={s`text-xs text-green-700 font-medium`}>Verified</Text>
                        </View>
                      )}
                    </View>
                    <Text style={s`text-xs text-gray-500 mt-1`}>
                      {profile?.kycVerified 
                        ? 'Your identity is verified' 
                        : 'Complete KYC to unlock features'}
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              <TouchableOpacity 
                style={s`flex-row items-center justify-between p-4`}
                onPress={() => console.log('Navigate to Payment Methods')}
              >
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Ionicons name="credit-card" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Payment method</Text>
                    <Text style={s`text-xs text-gray-500 mt-1`}>Manage cards & bank accounts</Text>
                  </View>
                </View>
                <Ionicons name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              <TouchableOpacity 
                style={s`flex-row items-center justify-between p-4`}
                onPress={() => console.log('Navigate to Security')}
              >
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Ionicons name="security" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Security and Privacy</Text>
                    <Text style={s`text-xs text-gray-500 mt-1`}>
                      PIN, Biometrics, Password
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>
            </View>
          </View>

          {/* App Section */}
          <View>
            <Text style={s`text-sm font-semibold text-gray-500 mb-3`}>App</Text>
            <View style={s`bg-white rounded-2xl shadow-sm overflow-hidden`}>
              <TouchableOpacity 
                style={s`flex-row items-center justify-between p-4`}
                onPress={() => console.log('Navigate to Notifications')}
              >
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Ionicons name="notifications-none" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>Notifications</Text>
                    <Text style={s`text-xs text-gray-500`}>Manage alerts and preferences</Text>
                  </View>
                </View>
                <Ionicons name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>

              <View style={s`h-px bg-gray-100 mx-4`} />

              <TouchableOpacity 
                style={s`flex-row items-center justify-between p-4`}
                onPress={() => console.log('Navigate to Settings')}
              >
                <View style={s`flex-row items-center gap-4`}>
                  <View style={s`w-12 h-12 bg-blue-100 rounded-full items-center justify-center`}>
                    <Ionicons name="settings" color="#3b82f6" size={24} />
                  </View>
                  <View>
                    <Text style={s`font-semibold text-gray-800`}>App Settings</Text>
                    <Text style={s`text-xs text-gray-500`}>Preferences and configurations</Text>
                  </View>
                </View>
                <Ionicons name="chevron-right" color="#9ca3af" size={20} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={s`mt-8 gap-3`}>
            <TouchableOpacity 
              style={s`bg-white border border-gray-200 rounded-2xl p-4 items-center`}
              onPress={() => console.log('Help pressed')}
            >
              <Text style={s`text-gray-800 font-semibold`}>Help & Support</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={s`bg-red-50 border border-red-200 rounded-2xl p-4 items-center`}
              onPress={() => console.log('Logout pressed')}
            >
              <Text style={s`text-red-600 font-semibold`}>Log Out</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      
      {/* Floating Navigation Bar */}
      <Navbar 
        activePage={activePage} 
        onNavigate={handleNavigate} 
      />
    </SafeAreaView>
  );
}