import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SplashScreen from './SplashScreen';
import Onboard from './Onboard';
import Welcome from './Welcome';
import Profile from './Profile';
import Home from './Home';
import PersonalDetails from './PersonalDetails';
import OTP from './OTP';
import { ProfileProvider } from '../services/ProfileContext'; 

export type RootStackParamList = {
  SplashScreen: undefined;
  Onboard: undefined;
  Welcome: undefined;
  OTP: undefined;
  PersonalDetails: undefined;
  Profile: undefined;
  Home: undefined
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainStack() {
  
  return (
    <ProfileProvider> {/* Wrap everything with ProfileProvider */}
      <NavigationContainer>
        <Stack.Navigator initialRouteName="SplashScreen">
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
        </Stack.Navigator>
      </NavigationContainer>
    </ProfileProvider>
  );
}