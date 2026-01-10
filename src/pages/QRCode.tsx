import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Animated,
  Modal,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import s from 'twrnc';
import { RootStackParamList } from './MainStack';

type NavProp = NativeStackNavigationProp<
  RootStackParamList,
  'QRCode'
>;
export default function QRCode(){
    const naivgation = useNavigation<NavProp>();
    return(
    <View style={s`bg-pink`}>
        <Text style={s`text-lg text-blue-50`}>Hello</Text> 
    </View>
    )
}