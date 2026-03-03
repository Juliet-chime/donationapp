import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { style } from './style';

interface inputProps {
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  onChangeText: (text: string) => void;
}
const Input = ({
  label,
  placeholder,
  secureTextEntry,
  keyboardType,
  onChangeText,
}: inputProps) => {
  const [value, setValue] = useState('');
  return (
    <View>
      <Text style={style.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        style={style.input}
        value={value}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onChangeText={val => {
          setValue(val);
          onChangeText(val);
        }}
      />
    </View>
  );
};

export default Input;
