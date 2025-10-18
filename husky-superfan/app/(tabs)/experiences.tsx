import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ExperiencesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Experiences</Text>
      <Text style={styles.subtitle}>Discover & Join Events</Text>
      <Text style={styles.description}>
        Browse and join exciting experiences, tailgates, and events happening around campus.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
});
