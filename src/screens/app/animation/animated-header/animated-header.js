import {View, Text} from 'react-native';
import React from 'react';

import Animated from 'react-native-reanimated';
import Header from '../../../../components/header';

export default function AnimatedHeader({showNotice, logOut}) {
  return (
    <Animated.View>
      <Header showNotice={showNotice} logOut={logOut} />
    </Animated.View>
  );
}
