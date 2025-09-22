import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Button from './Button';
import Display from './Display';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [operationDisplay, setOperationDisplay] = useState<string>('');

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
      setOperationDisplay(`${inputValue} ${nextOperation}`);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
      setOperationDisplay(`${newValue} ${nextOperation}`);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setOperationDisplay(`${previousValue} ${operation} ${inputValue} =`);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
    setOperationDisplay('');
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const toggleSign = () => {
    if (display !== '0') {
      setDisplay(display.charAt(0) === '-' ? display.substr(1) : '-' + display);
    }
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  return (
    <View style={styles.container}>
      <Display value={display} operation={operationDisplay} />
      
      <View style={styles.buttonContainer}>
        {/* First Row */}
        <View style={styles.row}>
          <Button title="C" onPress={clear} type="clear" />
          <Button title="±" onPress={toggleSign} type="clear" />
          <Button title="%" onPress={inputPercent} type="clear" />
          <Button title="÷" onPress={() => inputOperation('÷')} type="operator" />
        </View>

        {/* Second Row */}
        <View style={styles.row}>
          <Button title="7" onPress={() => inputNumber('7')} type="number" />
          <Button title="8" onPress={() => inputNumber('8')} type="number" />
          <Button title="9" onPress={() => inputNumber('9')} type="number" />
          <Button title="×" onPress={() => inputOperation('×')} type="operator" />
        </View>

        {/* Third Row */}
        <View style={styles.row}>
          <Button title="4" onPress={() => inputNumber('4')} type="number" />
          <Button title="5" onPress={() => inputNumber('5')} type="number" />
          <Button title="6" onPress={() => inputNumber('6')} type="number" />
          <Button title="-" onPress={() => inputOperation('-')} type="operator" />
        </View>

        {/* Fourth Row */}
        <View style={styles.row}>
          <Button title="1" onPress={() => inputNumber('1')} type="number" />
          <Button title="2" onPress={() => inputNumber('2')} type="number" />
          <Button title="3" onPress={() => inputNumber('3')} type="number" />
          <Button title="+" onPress={() => inputOperation('+')} type="operator" />
        </View>

        {/* Fifth Row */}
        <View style={styles.row}>
          <View style={styles.zeroButton}>
            <Button title="0" onPress={() => inputNumber('0')} type="number" />
          </View>
          <Button title="." onPress={inputDecimal} type="number" />
          <Button title="=" onPress={performCalculation} type="equals" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
    paddingTop: 60,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  zeroButton: {
    flex: 2,
    marginRight: 5,
  },
});
