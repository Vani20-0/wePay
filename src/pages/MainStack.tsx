import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EncryptedStorage from 'react-native-encrypted-storage';
import SplashScreen from './SplashScreen';
import Onboard from './Onboard';
import Welcome from './Welcome';
import Profile from './Profile';
import Home from './Home';
import Complete1 from './Complete1';
import Complete2 from './Complete2';
import Complete3 from './Complete3';
import KYC from './KYC';
import PersonalDetails from './PersonalDetails';
import OTP from './OTP';
import Login from './Login';
import ForgotPassword from './ForgotPassword';
import { ProfileProvider } from '../services/ProfileContext';
import Security from './ProfileSub/Security';
import Statement from './Statement';
import OfflineBalance from './OfflineBalance';
import Personalinfo from './ProfileSub/Personalinfo';
import Notifications from './ProfileSub/Notifications';
import PaymentMethod from './ProfileSub/PaymentMethod';
import AppSettings from './ProfileSub/AppSettings';
import HelpSupport from './ProfileSub/HelpSupport';
import KYCForm from './ProfileSub/KYCForm';
import QRCode from './QRCode';
export type RootStackParamList = {
  SplashScreen: undefined;
  Onboard: undefined;
  Welcome: undefined;
  OTP: { phoneNumber: string; formData: { email: string; password: string } };
  PersonalDetails: { email: string; password: string; token: string };
  Profile: undefined;
  Home: { uid: string };
  Complete1: undefined;
  Complete2: undefined;
  Complete3: undefined;
  KYC: undefined;
  Login: { token: string };
  Security: undefined;
  Statement: undefined;
  OfflineBalance: undefined;
  ForgotPassword: undefined;
  Personalinfo: undefined;
  Notifications: undefined;
  AppSettings: undefined;
  HelpSupport: undefined;
  PaymentMethod: undefined;
  KYCForm: undefined;
  QRCode: { walletId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainStack() {
  const [initialRoute, setInitialRoute] = useState<string | null>(null);
  const [onboardingParams, setOnboardingParams] = useState<
    { token: string } | undefined
  >(undefined);
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await EncryptedStorage.getItem('refreshToken');
      const uid = await EncryptedStorage.getItem('uid');
      console.log(token);
      if (token) {
        setOnboardingParams({ token: token });
        setInitialRoute('Login');
      } else {
        setInitialRoute('SplashScreen');
      }
    } catch (error) {
      setInitialRoute('Home');
    }
  };
  if (!initialRoute) {
    return null;
  }

  return (
    <ProfileProvider>
      {/* Wrap everything with ProfileProvider */}
      <NavigationContainer>
        <Stack.Navigator initialRouteName={initialRoute}>
          <Stack.Screen
            name="SplashScreen"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Onboard"
            component={Onboard}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Welcome"
            component={Welcome}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Profile"
            component={Profile}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="OTP"
            component={OTP}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Home"
            component={Home}
            initialParams={onboardingParams}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PersonalDetails"
            component={PersonalDetails}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Complete1"
            component={Complete1}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Complete2"
            component={Complete2}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Complete3"
            component={Complete3}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="KYC"
            component={KYC}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Login"
            component={Login}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPassword}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Security"
            component={Security}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Statement"
            component={Statement}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="OfflineBalance"
            component={OfflineBalance}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Personalinfo"
            component={Personalinfo}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Notifications"
            component={Notifications}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="AppSettings"
            component={AppSettings}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupport}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PaymentMethod"
            component={PaymentMethod}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="KYCForm"
            component={KYCForm}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="QRCode"
            component={QRCode}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ProfileProvider>
  );
}
