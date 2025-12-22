import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Onboard: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Onboard Screen</Text>
    </View>
  );
};

export default Onboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0B1C2D',
  },
});
