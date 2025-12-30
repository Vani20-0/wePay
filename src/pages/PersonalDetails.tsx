import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Alert,
} from 'react-native';
import s from 'twrnc';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './MainStack';
import { RouteProp } from '@react-navigation/native';
import StatusBar from '../components/statusbar';
import { createUserProfile } from '../utils/apicall';
import { isValidDOB,isValidName } from '../utils/validation'; 


type NavProp = NativeStackNavigationProp<RootStackParamList, 'PersonalDetails'>;
type PersonalDetailsRouteProp = RouteProp<RootStackParamList, 'PersonalDetails'>;

export default function PersonalDetails({ route }: { route: PersonalDetailsRouteProp }) {
  const navigation = useNavigation<NavProp>();
  const { email, password, token } = route.params;

  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');

  const handleContinue = async () => {
    if (step === 1 && !name.trim()) {
      Alert.alert('Required', 'Please enter your full name');
      return;
    }
    if (step === 1 && !isValidName(name)) {
        Alert.alert('Invalid Name', 'Please enter a valid full name.');
        return;
    }
    if (step === 2 && !gender) {
      Alert.alert('Required', 'Please select your gender');
      return;
    }
    if (step === 3 && !dob) {
      Alert.alert('Required', 'Please enter your date of birth');
      return;
    }
    if (step === 3 && !isValidDOB(dob)) {
        Alert.alert('Invalid DOB', 'Please enter a valid date of birth in YYYY-MM-DD format.');
        return;
    }

    if (step < totalSteps) {
      setStep(step + 1);
    }
    else {
      // All steps completed, submit data
      try{
        const profiledata = {
          name,
          email,
          dob,
          gender,
          password
        }
        const response = await createUserProfile(profiledata, token);
        if (response.data.success) {
          Alert.alert('Success', 'Profile created successfully');
          navigation.navigate('Complete2'); // Or any next screen
        } else {
          Alert.alert('Error', response.data.message || 'Failed to create profile');
        }
      } catch (error: any) {
         Alert.alert(
          'Error',
           error?.response?.data?.message ||
           error.message ||
          'Failed to connect to server',
        );
      }
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <StatusBar
              currentBar={2}
              totalBars={3}
              currentStep={1}
              totalSteps={3}
            />
            <Text style={s`text-3xl font-bold text-black text-center mb-4`}>
              Enter your name
            </Text>

            <Text style={s`text-sm text-black font-semibold text-left mx-3 mb-1`}>
              Name
            </Text>
            <View style={s`mb-10`}>
              <TextInput
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                style={s`w-full h-14 px-4 rounded-xl bg-gray-100 text-black`}
              />
            </View>
          </>
        );

      case 2:
        return (
          <>
            <StatusBar
              currentBar={2}
              totalBars={3}
              currentStep={2}
              totalSteps={3}
            />
            <Text style={s`text-3xl font-bold text-black text-center mb-4`}>
              Gender
            </Text>

            <Text style={s`text-sm text-black text-center mb-6`}>
              Select the gender that describes you the best
            </Text>

            <View style={s`flex-row justify-between mb-10`}>
              {['Male', 'Female', 'Other'].map(item => (
                <TouchableOpacity
                  key={item}
                  style={[
                    s`flex-1 h-14 mx-1 rounded-xl items-center justify-center`,
                    gender === item ? s`bg-[#5DB9A0]` : s`bg-gray-100`,
                  ]}
                  onPress={() => setGender(item)}
                >
                  <Text
                    style={s.style(
                      'font-semibold',
                      gender === item ? 'text-white' : 'text-black',
                    )}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        );

      case 3:
        return (
          <>
            <StatusBar
              currentBar={2}
              totalBars={3}
              currentStep={3}
              totalSteps={3}
            />
            <Text style={s`text-3xl font-bold text-black text-center mb-4`}>
              Enter your DOB
            </Text>

            <Text style={s`text-sm text-black text-left mx-3 mb-1`}>
              Date of Birth
            </Text>

            <View style={s`mb-10`}>
              <TextInput
                placeholder="Date of Birth (YYYY-MM-DD)"
                value={dob}
                onChangeText={setDob}
                keyboardType="number-pad"
                style={s`w-full h-14 px-4 rounded-xl bg-gray-100 text-black`}
              />
            </View>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={s`flex-1 bg-white`}>
      <View style={s`px-4 pt-5`}>
        {/* Header */}
        <View style={s`flex-row items-center justify-between mb-6`}>
          <TouchableOpacity
            style={s`w-8 h-12 items-center justify-center`}
            onPress={() => navigation.goBack()}
          >
            <Text style={s`text-3xl text-gray-700`}>‹</Text>
          </TouchableOpacity>

          <Image
            source={require('../assets/wepay.png')}
            style={{ width: 150, height: 135, resizeMode: 'contain' }}
          />

          <View style={s`w-8`} />
        </View>

        {/* Step Content */}
        {renderStep()}

        {/* CTA */}
        <TouchableOpacity
          style={[
            s`w-full h-14 rounded-full items-center justify-center`,
            { backgroundColor: '#5DB9A0' },
          ]}
          onPress={handleContinue}
        >
          <Text style={s`text-white font-bold text-lg`}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
