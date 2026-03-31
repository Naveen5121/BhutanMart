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
import homeScreen from '../screens/app/home-screen/home-screen';
import CategoryProduct from '../screens/app/category-screen/category-product/category-product';
import ProductDetails from '../screens/app/category-screen/product-details/product-details';
import Labels from '../screens/app/profile-screen/labels/labels';
import Cart from '../screens/app/cart/cart/cart';
import AddShippingAddress from '../screens/app/profile-screen/shipping-address/add-shipping-address/add-shipping-address';
import ViewShippingAddress from '../screens/app/profile-screen/shipping-address/view-shipping-address/view-shipping-address';
import FloatingCartButton from '../components/floatingcartBtn';
import SubCategories from '../screens/app/category-screen/sub-categories/sub-categories';
import ProfileNavigator from './profile-navigator';
import CartCheckout from '../screens/app/cart/cart-checkout/cart-checkout';
import OrderSuccess from '../screens/app/order/order-success/order-success';
import OrderDetails from '../screens/app/order/order-details/order-details';

import Search from '../screens/app/search/search';
import EditProfile from '../screens/app/profile-screen/edit-profile/edit-profile';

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
          component={homeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="SubCategories"
          component={SubCategories}
          options={{
            title: 'Sub Categories',
          }}
        />
        <Stack.Screen
          name="CategoryProduct"
          component={CategoryProduct}
          options={{
            title: 'Sub Category Product',
            headerRight: () => <SearchIcon />,
          }}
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

        <Stack.Screen
          name="OrderSuccess"
          component={OrderSuccess}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="OrderDetails"
          component={OrderDetails}
          options={{title: 'Order Details'}}
        />

        <Stack.Screen
          name="Search"
          component={Search}
          options={{headerShown: false}}
        />

        <Stack.Screen
          name="EditProfile"
          component={EditProfile}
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
