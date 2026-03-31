import React from 'react';
import {
  NavigationContainer,
  useNavigationState,
} from '@react-navigation/native';
import {StatusBar, StyleSheet} from 'react-native';
import {COLORS} from '../constants/colors';
import {CartIcon, GoBack} from '../components/header-components';
import {FONT_FAMILY} from '../constants/font-family';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import HomeScreen from '../screens/app/home-screen/home-screen';
import CategoryProduct from '../screens/app/category-screen/category-product/category-product';
import ProductDetails from '../screens/app/category-screen/product-details/product-details';
import Labels from '../screens/app/profile-screen/labels/labels';
import Cart from '../screens/app/cart/cart/cart';
import FloatingCartButton from '../components/floatingcartBtn';
import AddShippingAddress from '../screens/app/profile-screen/shipping-address/add-shipping-address/add-shipping-address';
import ViewShippingAddress from '../screens/app/profile-screen/shipping-address/view-shipping-address/view-shipping-address';
import CartCheckout from '../screens/app/cart/cart-checkout/cart-checkout';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.WHITE,
            elevation: 0,
          },
          headerTitleAlign: 'left',
          headerBackVisible: false,
          headerShown: true,
          headerShadowVisible: true,
          headerTitleStyle: styles.headerTitle,
          headerLeft: () => <GoBack />,
        }}>
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CategoryProduct"
          component={CategoryProduct}
          options={{title: 'Category'}}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetails}
          options={{title: 'Product Details'}}
        />
        <Stack.Screen
          name="Labels"
          component={Labels}
          options={{title: 'Profile'}}
        />
        <Stack.Screen
          name="Cart"
          component={Cart}
          options={{title: 'My Cart'}}
        />

        <Stack.Screen
          name="AddShippingAddress"
          component={AddShippingAddress}
          options={{title: '+Add Shipping Address'}}
        />

        <Stack.Screen
          name="ViewShippingAddress"
          component={ViewShippingAddress}
          options={{title: 'My Address'}}
        />

        <Stack.Screen
          name="CartCheckout"
          component={CartCheckout}
          options={{title: 'Checkout'}}
        />
      </Stack.Navigator>

      {/* ✅ Show FloatingCartButton only if the current screen is NOT "Cart" */}
      <ConditionalFloatingCartButton />
    </NavigationContainer>
  );
}

// Define an array of screens where FloatingCartButton should NOT appear
const hiddenScreens = [
  'Cart',
  'ViewShippingAddress',
  'AddShippingAddress',
  'Labels',
];

function ConditionalFloatingCartButton() {
  const state = useNavigationState(state => state);
  const currentScreen = state?.routes[state.index]?.name;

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
