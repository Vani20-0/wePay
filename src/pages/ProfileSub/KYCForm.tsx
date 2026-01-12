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
import s from 'twrnc';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'KYCForm'>;

const KYCForm = () => {
  const navigation = useNavigation<NavProp>();
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [nationality, setNationality] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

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

      <View style={s`px-5 mb-4`}>
        <Text style={s`text-2xl font-bold text-gray-800`}>
          KYC Verification
        </Text>
        <Text style={s`text-sm text-gray-500 mt-1`}>
          Please provide your details for verification
        </Text>
      </View>

      <ScrollView style={s`flex-1`} contentContainerStyle={s`pb-6`}>
        {/* Full Name */}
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
                style={s`flex-1 text-base text-gray-800`}
                placeholder="Enter your full name"
                placeholderTextColor="#9CA3AF"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        {/* Date of Birth */}
        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Date of Birth</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="calendar-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-base text-gray-800`}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#9CA3AF"
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>

        {/* Nationality */}
        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Nationality</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="flag-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-base text-gray-800`}
                placeholder="Enter your nationality"
                placeholderTextColor="#9CA3AF"
                value={nationality}
                onChangeText={setNationality}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        {/* ID Number */}
        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>
            ID / Passport Number
          </Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="card-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-base text-gray-800`}
                placeholder="Enter your ID number"
                placeholderTextColor="#9CA3AF"
                value={idNumber}
                onChangeText={setIdNumber}
                autoCapitalize="characters"
              />
            </View>
          </View>
        </View>

        {/* Address */}
        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>
            Residential Address
          </Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="home-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-base text-gray-800`}
                placeholder="Enter your address"
                placeholderTextColor="#9CA3AF"
                value={address}
                onChangeText={setAddress}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        {/* City */}
        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>City</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="business-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-base text-gray-800`}
                placeholder="Enter your city"
                placeholderTextColor="#9CA3AF"
                value={city}
                onChangeText={setCity}
                autoCapitalize="words"
              />
            </View>
          </View>
        </View>

        {/* Postal Code */}
        <View style={s`px-5 mt-4`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>Postal Code</Text>
          <View style={s`bg-gray-100 rounded-3xl p-4`}>
            <View style={s`flex-row items-center`}>
              <Ionicons
                name="location-outline"
                size={24}
                color="#5DB9A0"
                style={s`mr-4`}
              />
              <TextInput
                style={s`flex-1 text-base text-gray-800`}
                placeholder="Enter postal code"
                placeholderTextColor="#9CA3AF"
                value={postalCode}
                onChangeText={setPostalCode}
                keyboardType="numeric"
              />
            </View>
          </View>
        </View>

        {/* Document Upload Section */}
        <View style={s`px-5 mt-6`}>
          <Text style={s`font-semibold text-gray-800 mb-1`}>
            Upload Documents
          </Text>
          <Text style={s`text-xs text-gray-500 mb-3`}>
            Please upload a clear photo of your ID/Passport
          </Text>

          <TouchableOpacity
            style={s`bg-gray-100 rounded-3xl p-6 border-2 border-dashed border-gray-300`}
            onPress={() => console.log('Upload document')}
          >
            <View style={s`items-center`}>
              <View
                style={s`w-16 h-16 bg-[#5DB9A0] bg-opacity-20 rounded-full items-center justify-center mb-3`}
              >
                <Ionicons
                  name="cloud-upload-outline"
                  size={32}
                  color="#5DB9A0"
                />
              </View>
              <Text style={s`text-base font-medium text-gray-800`}>
                Upload ID Document
              </Text>
              <Text style={s`text-xs text-gray-500 mt-1`}>
                JPG, PNG or PDF (Max 5MB)
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={s`bg-gray-100 rounded-3xl p-6 border-2 border-dashed border-gray-300 mt-3`}
            onPress={() => console.log('Upload selfie')}
          >
            <View style={s`items-center`}>
              <View
                style={s`w-16 h-16 bg-[#5DB9A0] bg-opacity-20 rounded-full items-center justify-center mb-3`}
              >
                <Ionicons name="camera-outline" size={32} color="#5DB9A0" />
              </View>
              <Text style={s`text-base font-medium text-gray-800`}>
                Upload Selfie
              </Text>
              <Text style={s`text-xs text-gray-500 mt-1`}>
                Take a clear photo of yourself
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={s`m-4 mt-6 px-4 py-4 bg-[#5DB9A0] rounded-full`}
          onPress={() => setModalVisible(true)}
        >
          <Text style={s`text-white text-sm text-center font-medium`}>
            Submit for Verification
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={s`flex-1 bg-black/40 justify-center items-center`}>
          <View style={s`bg-white w-72 p-6 rounded-2xl`}>
            <View style={s`items-center mb-4`}>
              <View
                style={s`w-16 h-16 bg-green-100 rounded-full items-center justify-center`}
              >
                <Ionicons name="checkmark-circle" size={40} color="#10B981" />
              </View>
            </View>

            <Text style={s`text-lg font-semibold text-center text-gray-800`}>
              Submitted Successfully
            </Text>

            <Text style={s`text-sm text-gray-600 text-center mt-2`}>
              Your KYC verification is under review. You'll be notified within
              24-48 hours.
            </Text>

            <TouchableOpacity
              style={s`mt-5 py-3 bg-[#5DB9A0] rounded-full`}
              onPress={() => {
                setModalVisible(false);
                navigation.goBack();
              }}
            >
              <Text style={s`text-white text-center font-medium`}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default KYCForm;
