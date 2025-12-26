import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SplashScreen from './SplashScreen';
import Onboard from './Onboard';
import Welcome from './Welcome';
<<<<<<< HEAD
import OTP from './OTP';
import PersonalDetails from './PersonalDetails';
=======
import Profile from './Profile';
import Home from './Home';
import { ProfileProvider } from '../services/ProfileContext'; 
>>>>>>> e329e58569847781e750919f22d9d69bc4965959

export type RootStackParamList = {
  SplashScreen: undefined;
  Onboard: undefined;
  Welcome: undefined;
<<<<<<< HEAD
  OTP: undefined;
  PersonalDetails: undefined;
=======
  Profile: undefined;
  Home: undefined
>>>>>>> e329e58569847781e750919f22d9d69bc4965959
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainStack() {
  
  return (
<<<<<<< HEAD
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
          name="OTP"
          component={OTP}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="PersonalDetails"
          component={PersonalDetails}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
=======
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
            name="Home"
            component={Home}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ProfileProvider>
>>>>>>> e329e58569847781e750919f22d9d69bc4965959
  );
}