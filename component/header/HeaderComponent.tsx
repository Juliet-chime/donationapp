import { View, Text } from 'react-native';
import React from 'react';
import Header from './Header';

const HeaderComponent = ({
  title,
  greeting,
}: {
  title?: string;
  greeting?: string;
}) => {
  return (
    <View>
      <View>
        {' '}
        <Text>{greeting}</Text>
        <Header title={title} />
      </View>
    </View>
  );
};

export default HeaderComponent;
