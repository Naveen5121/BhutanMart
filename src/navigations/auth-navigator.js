import {View, Text} from 'react-native';
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import OnboardingScreen from '../screens/auth/onboarding-screen/onboarding-screen';
import OtpVerification from '../screens/auth/otp-verification/otp-verification';
import SignUp from '../screens/auth/sign-up/sign-up';
//import OtpVerification from '../screens/auth/otp-verification/otp-verification';

const Stack = createStackNavigator();
export default function AuthNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitleAlign: 'center',
          headerBackVisible: false,
          headerShown: false,
        }}>
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />

        <Stack.Screen name="OtpVerification" component={OtpVerification} />

        <Stack.Screen name="SignUp" component={SignUp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
