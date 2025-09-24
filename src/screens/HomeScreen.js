import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// Define the categories to display on the home screen
const categories = [
  { key: 'javascript.beginner', title: 'JS Beginner' },
  { key: 'javascript.intermediate', title: 'JS Intermediate' },
  { key: 'javascript.advanced', title: 'JS Advanced' },
  { key: 'logical', title: 'JS Logical Questions' },
  { key: 'react_native', title: 'React Native Questions' },
];

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Select a Category</Text>
      {categories.map((category) => (
        <TouchableOpacity
          key={category.key}
          style={styles.card}
          onPress={() =>
            navigation.navigate('QuestionsList', {
              categoryKey: category.key,
              title: category.title,
            })
          }
        >
          <Text style={styles.cardText}>{category.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardText: {
    fontSize: 18,
    color: '#4A90E2',
    fontWeight: '600',
  },
});

export default HomeScreen;