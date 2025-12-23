import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import s  from 'twrnc';

const Onboard: React.FC = () => {
  return (
      <View style={s`flex-1 justify-center items-center bg-blue-500`}>
      <Text style={s`text-white text-xl font-bold`}>
        s`` works perfectly
      </Text>
    </View>
  );
};

export default Onboard;
