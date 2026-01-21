import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Image,
  Dimensions
} from 'react-native';
import {jwtDecode} from 'jwt-decode';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import LinearGradient from 'react-native-linear-gradient';
import {getUserProfile, getBalance} from '../utils/apicall';
import EncryptedStorage from 'react-native-encrypted-storage';
import { WithNavbar } from '../components/WithNavbar';
import QRCodeSVG from 'react-native-qrcode-svg';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<
  RootStackParamList,
  'QRCode'
>;

export default function QRCode ({ navigation, route }: Props) {
const { walletId } = route.params;
return (
    <View style={s`flex-1 bg-gray-50`}>
      <StatusBar backgroundColor="#2C4A6B" barStyle="light-content" />
      
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <QRCodeSVG
        value={walletId}
        size={200}
      />
    </View>
    </View>
)
}
      
      
