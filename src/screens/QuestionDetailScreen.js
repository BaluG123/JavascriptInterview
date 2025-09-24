import React from 'react';
import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';

const QuestionDetailScreen = ({ route }) => {
  const { question } = route.params;

  // Simple function to handle basic markdown-like formatting
  const formatText = (text) => {
    if (!text) return '';
    
    // Basic formatting - you can enhance this as needed
    return text
      .replace(/\*\*(.*?)\*\*/g, '$1') // Remove **bold** but keep text
      .replace(/\*(.*?)\*/g, '$1'); // Remove *italic* but keep text
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.questionTitle}>{question.question}</Text>
      
      <View style={styles.answerContainer}>
        <Text style={styles.answerText}>{formatText(question.answer)}</Text>
      </View>

      {question.code_example && (
        <>
          <Text style={styles.subHeader}>Code Example:</Text>
          <View style={styles.codeBlock}>
            <Text style={styles.codeText}>{question.code_example}</Text>
          </View>
        </>
      )}

      {question.explanation && (
        <>
          <Text style={styles.subHeader}>Key Concepts:</Text>
          <View style={styles.explanationBlock}>
            <Text style={styles.explanationText}>
              {formatText(question.explanation)}
            </Text>
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 16,
  },
  questionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  answerContainer: {
    marginBottom: 20,
  },
  answerText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  subHeader: {
    fontSize: 20,
    fontWeight: '600',
    color: '#444',
    marginTop: 10,
    marginBottom: 10,
  },
  codeBlock: {
    backgroundColor: '#2d2d2d',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  codeText: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    color: '#e0e0e0',
    fontSize: 14,
  },
  explanationBlock: {
    backgroundColor: '#eef5fd',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4A90E2',
  },
  explanationText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
  },
});

export default QuestionDetailScreen;