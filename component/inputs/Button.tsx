import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import React from 'react';
import { style } from './style';

interface btnProps {
  title?: string;
  isDisabled?: boolean;
  onPress?: () => void;
  loading?:boolean;
}

const Button = ({ title, isDisabled, onPress,loading }: btnProps) => {
  return (
    <Pressable
      disabled={isDisabled}
      style={[style.button, isDisabled && style.disabled]}
      onPress={() => onPress?.()}
    >
    <Text style={style.title}>{loading?<ActivityIndicator color={'white'}/>:title}</Text>
    </Pressable>
  );
};

export default Button;
