import React, { useRef, useState } from 'react';
import { View, Text } from 'react-native';
import style from './style';

const Badge = ({
  isInactive,
  title,
}: {
  isInactive?: boolean;
  title?: string;
}) => {
  const [width, setWidth] = useState(0);
  const textRef = useRef(null);
  const paddingHorizontal = 10;
  const badgeWidth = {
    width: paddingHorizontal * 2 + width,
  };
  return (
    <View style={[style.badge, badgeWidth, isInactive && { opacity: 0.5 }]}>
      <Text
        onTextLayout={event => {
          setWidth(event.nativeEvent.lines[0].width);
        }}
        ref={textRef}
        style={[style.title]}
      >
        {title}
      </Text>
    </View>
  );
};

export default Badge;
