import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { INTERVIEW_DATA } from '../data/interviewQuestions';

// Helper to get nested data from a string path
const getNestedData = (obj, path) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const QuestionsListScreen = ({ route, navigation }) => {
  const { categoryKey, title } = route.params;
  const questions = getNestedData(INTERVIEW_DATA, categoryKey);

  React.useLayoutEffect(() => {
    navigation.setOptions({ title });
  }, [navigation, title]);

  if (!questions || questions.length === 0) {
    return (
      <View style={styles.container}>
        <Text>No questions found for this category.</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('QuestionDetail', { question: item })}
    >
      <Text style={styles.itemText}>{item.question}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={questions}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
});

export default QuestionsListScreen;