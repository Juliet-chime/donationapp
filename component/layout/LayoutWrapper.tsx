import { StyleSheet, Text, View } from 'react-native';
import React, { ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const LayoutWrapper = ({ children }: { children?: ReactNode }) => {
  const { top } = useSafeAreaInsets();
  return <View style={[{ marginTop: top, flex: 1 }]}>{children}</View>;
};

export default LayoutWrapper;

const styles = StyleSheet.create({});
