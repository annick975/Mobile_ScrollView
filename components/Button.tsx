import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'equals' | 'clear';
}

export default function Button({ title, onPress, type = 'number' }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, styles[type]]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.buttonText, styles[`${type}Text`]]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 80,
    margin: 5,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  number: {
    backgroundColor: '#333',
  },
  operator: {
    backgroundColor: '#ff9500',
  },
  equals: {
    backgroundColor: '#ff9500',
  },
  clear: {
    backgroundColor: '#a6a6a6',
  },
  buttonText: {
    fontSize: 32,
    fontWeight: '400',
  },
  numberText: {
    color: '#fff',
  },
  operatorText: {
    color: '#fff',
    fontWeight: '500',
  },
  equalsText: {
    color: '#fff',
    fontWeight: '500',
  },
  clearText: {
    color: '#000',
    fontWeight: '500',
  },
});
