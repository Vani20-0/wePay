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
import { Switch as RNSwitch } from 'react-native-switch';
import s from 'twrnc';
import { RootStackParamList } from '../MainStack';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Notifications'>;

const Notifications = () => {
  const navigation = useNavigation<NavProp>();

  const [paymentAlerts, setPaymentAlerts] = useState(true);
  const [activityAlerts, setActivityAlerts] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);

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

      <ScrollView contentContainerStyle={s`pb-6`}>
        {/* Notification Types */}
        <View style={s`px-5 mt-2 mb-2`}>
          <Text style={s`font-semibold text-gray-800 mb-2`}>
            Notification Types
          </Text>

          <View style={s`bg-gray-100 rounded-xl`}>
            {/* Payment Alerts */}
            <Row
              icon="card-outline"
              title="Payment Alerts"
              subtitle="Transactions & transfers"
              value={paymentAlerts}
              onChange={setPaymentAlerts}
            />

            {/* Activity Updates */}
            <Row
              icon="trending-up-outline"
              title="Activity Updates"
              subtitle="Account activity"
              value={activityAlerts}
              onChange={setActivityAlerts}
              border
            />

            {/* Security Alerts */}
            <Row
              icon="shield-checkmark-outline"
              title="Security Alerts"
              subtitle="Login & security changes"
              value={securityAlerts}
              onChange={setSecurityAlerts}
            />
          </View>
        </View>

        {/* Delivery Methods */}
        <View style={s`mt-4 px-5`}>
          <Text style={s`font-semibold text-gray-800 mb-2`}>
            Delivery Methods
          </Text>

          <View style={s`bg-gray-100 rounded-xl`}>
            <Row
              icon="notifications-outline"
              title="Push Notifications"
              subtitle="In-app notifications"
              value={pushNotifications}
              onChange={setPushNotifications}
              border
            />

            <Row
              icon="mail-outline"
              title="Email Notifications"
              subtitle="Receive emails"
              value={emailNotifications}
              onChange={setEmailNotifications}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const Row = ({
  icon,
  title,
  subtitle,
  value,
  onChange,
  border,
}: {
  icon: string;
  title: string;
  subtitle: string;
  value: boolean;
  onChange: (v: boolean) => void;
  border?: boolean;
}) => (
  <View
    style={s`p-4 flex-row items-center justify-between ${
      border ? 'border-b border-gray-200' : ''
    }`}
  >
    <View style={s`flex-row items-center flex-1 mr-4`}>
      <View
        style={s`w-10 h-10 bg-[#CFF7EB] rounded-full items-center justify-center mr-3`}
      >
        <Ionicons name={icon} size={22} color="#1cc29f" />
      </View>

      <View style={s`flex-1`}>
        <Text style={s`font-semibold text-gray-900`}>{title}</Text>
        <Text style={s`text-sm text-gray-500 mt-1`}>{subtitle}</Text>
      </View>
    </View>

    <RNSwitch value={value} onValueChange={onChange} {...switchProps} />
  </View>
);

/* EXACT same switch styling as Security */
const switchProps = {
  circleSize: 25,
  barHeight: 30,
  backgroundActive: '#1cc29f',
  backgroundInactive: '#d1d5db',
  circleBorderWidth: 0,
  switchWidthMultiplier: 2.4,
  circleActiveColor: '#ffffff',
  circleInActiveColor: '#ffffff',
  renderInsideCircle: () => null,
  activeText: '',
  inActiveText: '',
};

export default Notifications;
