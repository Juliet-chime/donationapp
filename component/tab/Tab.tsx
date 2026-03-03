import React, { useRef, useState } from 'react';
import { Pressable, Text } from 'react-native';
import style from './style';

const Tab = ({
  isInactive,
  tabId,
  onPress,
  title,
}: {
  title?: string;
  isInactive?: boolean;
  tabId?: number;
  onPress?: (id?: number) => void;
}) => {
  const [width, setWidth] = useState(0);
  const textRef = useRef(null);
  const paddingHorizontal = 33;
  const tabWidth = {
    width: paddingHorizontal * 2 + width,
  };
  return (
    <Pressable
      style={[style.tab, isInactive && style.inactiveTab, tabWidth]}
      onPress={() => onPress?.(tabId)}
    >
      <Text
        onTextLayout={event => {
          setWidth(event.nativeEvent.lines[0].width);
        }}
        ref={textRef}
        style={[style.title, isInactive && style.inactiveTitle]}
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default Tab;
