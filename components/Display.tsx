import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DisplayProps {
  value: string;
  operation?: string;
}

export default function Display({ value, operation }: DisplayProps) {
  return (
    <View style={styles.container}>
      {operation && (
        <Text style={styles.operationText} numberOfLines={1} adjustsFontSizeToFit>
          {operation}
        </Text>
      )}
      <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
    padding: 20,
    marginBottom: 10,
    borderRadius: 10,
    minHeight: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  operationText: {
    color: '#888',
    fontSize: 24,
    fontWeight: '300',
    textAlign: 'right',
    marginBottom: 5,
  },
  text: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '300',
    textAlign: 'right',
  },
});
