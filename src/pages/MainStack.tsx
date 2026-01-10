import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SplashScreen from './SplashScreen';
import Onboard from './Onboard';
import Welcome from './Welcome';
import Profile from './Profile';
import Home from './Home';
import Complete1 from './Complete1';
import Complete2 from './Complete2';
import Complete3 from './Complete3';
import PersonalDetails from './PersonalDetails';
import OTP from './OTP';
import Login from './Login';
import { ProfileProvider } from '../services/ProfileContext'; 
import Security from './ProfileSub/Security';
import Statement from './Statement';
import OfflineBalance from './OfflineBalance';
import QRCode from './QRCode';
import KYCIntro from './KYCIntro';
import KYCCamera from './KYCCamera';

export type RootStackParamList = {
  SplashScreen: undefined;
  Onboard: undefined;
  Welcome: undefined;
  OTP: {phoneNumber: string; formData: {email: string, password: string}};
  PersonalDetails:{email: string; password: string; token: string};
  Profile: undefined;
  Home: undefined
  Complete1:undefined;
  Complete2:undefined;
  Complete3:undefined;
  KYCIntro:undefined;
  KYCCamera:undefined;
  Login:{token: string};
  Security:undefined;
  Statement:undefined;
  OfflineBalance:undefined;
  QRCode:undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainStack() {
  
  return (
    <ProfileProvider> {/* Wrap everything with ProfileProvider */}
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Complete2">
          <Stack.Screen
            name="SplashScreen"
            component={SplashScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Onboard"
            component={Onboard}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Welcome"
            component={Welcome}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Profile"
            component={Profile}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="OTP"
            component={OTP}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Home"
            component={Home}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="PersonalDetails"
            component={PersonalDetails}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Complete1"
            component={Complete1}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Complete2"
            component={Complete2}
            options={{headerShown: false}}
          />
           <Stack.Screen
            name="Complete3"
            component={Complete3}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="KYCIntro"
            component={KYCIntro}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Login"
            component={Login}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Security"
            component={Security}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Statement"
            component={Statement}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="OfflineBalance"
            component={OfflineBalance}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="QRCode"
            component={QRCode}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="KYCCamera"
            component={KYCCamera}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ProfileProvider>
  );
}