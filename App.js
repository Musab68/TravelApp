import React from 'react';
import { NavigationContainer } from '@react-navigation/native'; // [cite: 27, 30]
import { Text, View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Text>Navigation Ready!</Text> 
      </View>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});