import {Animated} from 'react-native';
import React from 'react';

import Header from '../../../../components/header';

export default function AnimatedHeader({showNotice, logOut, scrollY}) {
  const opacity = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 120],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      })
    : 1;

  const translateY = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 120],
        outputRange: [0, -8],
        extrapolate: 'clamp',
      })
    : 0;

  return (
    <Animated.View style={{opacity, transform: [{translateY}]}}>
      <Header showNotice={showNotice} logOut={logOut} />
    </Animated.View>
  );
}
