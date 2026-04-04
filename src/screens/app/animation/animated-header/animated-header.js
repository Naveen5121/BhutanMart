import {View, Text} from 'react-native';
import React from 'react';

import {useCollapsibleContext} from '@r0b0t3d/react-native-collapsible';
import Animated, {interpolate, useAnimatedStyle} from 'react-native-reanimated';
import Header from '../../../../components/header';

export default function AnimatedHeader({showNotice, logOut}) {
  const {scrollY} = useCollapsibleContext();

  const headerAnimatedStyle = useAnimatedStyle(() => {
    if (!scrollY) return {opacity: 1};
    const opacity = interpolate(scrollY.value, [0, 120], [1, 0]);
    return {opacity};
  });

  return (
    <Animated.View style={headerAnimatedStyle}>
      <Header showNotice={showNotice} logOut={logOut} />
    </Animated.View>
  );
}
