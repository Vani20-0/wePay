import React from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import s from 'twrnc';
import Ionicons from 'react-native-vector-icons/Ionicons';

const HelpSupport = () => {
  return (
    <SafeAreaView style={s`flex-1 bg-gray-50`}>
      {/* Header */}
      <View style={s`flex-row items-center justify-between px-5 py-3`}>
        <TouchableOpacity style={s`w-8 h-12 items-center justify-center`}>
          <Text style={s`text-3xl text-gray-600`}>‹</Text>
        </TouchableOpacity>

        <Image
          source={require('../../assets/wepay2.png')} // ensure your path is correct
          style={{ width: 100, height: 80, resizeMode: 'contain' }}
        />

        <View style={s`w-8`} />
      </View>

      <ScrollView style={s`flex-1`} contentContainerStyle={s`pb-6 px-5`}>
        {/* Intro */}
        <View style={s`bg-white rounded-2xl p-4 mt-2 shadow-sm`}>
          <Text style={s`text-gray-700 text-sm`}>
            Welcome to the Help & Support section. Here you can find answers to
            frequently asked questions, guides, and tips to use the app.
          </Text>
        </View>

        {/* FAQ */}
        <View style={s`mt-4`}>
          {[
            {
              question: 'How do I reset my password?',
              answer: 'Go to Security & Privacy and select "Change Password".',
            },
            {
              question: 'How do I verify my identity?',
              answer:
                'Go to Identity Verification in your profile and follow the KYC process.',
            },
            {
              question: 'How do I contact support?',
              answer: 'For now, please send an email to support@wepay.com.',
            },
            {
              question: 'Can I change my language settings?',
              answer: 'Yes, go to App Settings & select Language.',
            },
            {
              question: 'How can I manage my notifications?',
              answer: 'Go to Notifications in App section to manage alerts.',
            },
          ].map((item, index) => (
            <View
              key={index}
              style={s`bg-white rounded-2xl p-4 mb-3 shadow-sm`}
            >
              <Text style={s`font-semibold text-gray-800 text-sm`}>
                Q: {item.question}
              </Text>
              <Text style={s`text-gray-500 mt-1 text-sm`}>
                A: {item.answer}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HelpSupport;
