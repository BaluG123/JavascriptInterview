import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Home'); // Use replace to prevent going back to the splash screen
    }, 2000); // 2 seconds delay
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Interview Prep</Text>
      <ActivityIndicator size="large" color="#ffffff" />
      <Text style={styles.subtitle}>Loading questions...</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4A90E2',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginTop: 20,
  },
});

export default SplashScreen;