import React from 'react';

import {
  NavigationContainer,
  useNavigationState,
} from '@react-navigation/native';

import {StatusBar, StyleSheet, Text} from 'react-native';
import {COLORS} from '../constants/colors';
import {GoBack, SearchIcon} from '../components/header-components';
import {FONT_FAMILY} from '../constants/font-family';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import BottomTabNavigator from './bottom-tab-navigator';
import FloatingCartButton from '../components/floatingcartBtn';

//import CartCheckout from '../screens/app/cart/cart-checkout/cart-checkout copy';

const Stack = createNativeStackNavigator();

export default function AppNavigator({}) {
  return (
    <NavigationContainer>
      <StatusBar
        translucent={true}
        backgroundColor={'transparent'}
        barStyle="dark-content"
      />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.WHITE,
            elevation: 0,
          },
          headerTitleAlign: 'center',
          headerBackVisible: false,
          headerShown: true,
          headerShadowVisible: true,
          headerTitleStyle: styles.headerTitle,
          headerLeft: () => <GoBack />,
        }}>
        <Stack.Screen
          name="Home"
          component={BottomTabNavigator}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeScreen"
          getComponent={() => require('../screens/app/home-screen/home-screen').default}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SubCategories"
          getComponent={
            () => require('../screens/app/category-screen/sub-categories/sub-categories').default
          }
          options={{
            title: 'Sub Categories',
          }}
        />
        <Stack.Screen
          name="CategoryProduct"
          getComponent={
            () => require('../screens/app/category-screen/category-product/category-product').default
          }
          options={{
            title: 'Sub Category Product',
            headerRight: () => <SearchIcon />,
          }}
        />
        <Stack.Screen
          name="ProductDetails"
          getComponent={
            () => require('../screens/app/category-screen/product-details/product-details').default
          }
          options={{title: 'Product Details'}}
        />
        <Stack.Screen
          name="Labels"
          getComponent={() => require('../screens/app/profile-screen/labels/labels').default}
          options={{title: 'Profile'}}
        />
        <Stack.Screen
          name="Cart"
          getComponent={() => require('../screens/app/cart/cart/cart').default}
          options={{title: 'My Cart'}}
        />
        <Stack.Screen
          name="AddShippingAddress"
          getComponent={
            () =>
              require(
                '../screens/app/profile-screen/shipping-address/add-shipping-address/add-shipping-address'
              ).default
          }
          options={{title: '+Add Shipping Address'}}
        />
        <Stack.Screen
          name="ViewShippingAddress"
          getComponent={
            () =>
              require(
                '../screens/app/profile-screen/shipping-address/view-shipping-address/view-shipping-address'
              ).default
          }
          options={{title: 'My Address'}}
        />

        <Stack.Screen
          name="CartCheckout"
          getComponent={() => require('../screens/app/cart/cart-checkout/cart-checkout').default}
          options={{title: 'Checkout'}}
        />

        <Stack.Screen
          name="OrderSuccess"
          getComponent={() => require('../screens/app/order/order-success/order-success').default}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="OrderDetails"
          getComponent={() => require('../screens/app/order/order-details/order-details').default}
          options={{title: 'Order Details'}}
        />

        <Stack.Screen
          name="Search"
          getComponent={() => require('../screens/app/search/search').default}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="EditProfile"
          getComponent={() => require('../screens/app/profile-screen/edit-profile/edit-profile').default}
          options={{title: 'Edit Profile'}}
        />
      </Stack.Navigator>
      {/* Move the floating button here */}
      <ConditionalFloatingCartButton />
    </NavigationContainer>
  );
}

const hiddenScreens = [
  'Cart',
  'ViewShippingAddress',
  'AddShippingAddress',
  'Labels',
  'CartCheckout',
  'EditProfile',
];

function ConditionalFloatingCartButton() {
  const state = useNavigationState(state => state);

  if (!state || !state.routes || state.index === undefined) {
    return null; // Prevent crash if state is not available
  }

  const currentScreen = state.routes[state.index]?.name;

  return !hiddenScreens.includes(currentScreen) ? <FloatingCartButton /> : null;
}

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 15,
    color: COLORS.BLACK,
    textTransform: 'capitalize',
    fontFamily: FONT_FAMILY.primaryMedium,
  },
});
