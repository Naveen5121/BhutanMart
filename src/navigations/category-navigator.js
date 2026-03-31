import * as React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import {DrawerMenu} from '../components/header-components';

// import {AuthContext} from '../../auth-context';
// import homeScreen from '../screens/app/home-screen/home-screen';
import Categories from '../screens/app/category-screen/sub-categories/sub-categories';
import homeScreen from '../screens/app/home-screen/home-screen';
import mainCategories from '../screens/app/category-screen/main-categories/main-categories';

const Stack = createNativeStackNavigator();

export default function CategoryNavigator() {
  //const {userProfile} = React.useContext(AuthContext);
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleStyle: styles.headerTitle,

        headerStyle: {
          backgroundColor: COLORS.PRIMARY,
        },
        headerTitleAlign: 'left',
        headerShown: false,
      }}>
      <Stack.Screen
        name="mainCategories"
        component={mainCategories}
        options={{
          title: 'hello',
          // headerLeft: () => DrawerMenu(),
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 16,
    color: COLORS.WHITE,
    textTransform: 'capitalize',
    fontFamily: FONT_FAMILY.primaryMedium,
  },
  headerBtn: {
    fontSize: 10,
    color: COLORS.LIGHT_GREY,
    textTransform: 'capitalize',
    fontFamily: FONT_FAMILY.primaryMedium,
    marginRight: 5,
    backgroundColor: COLORS.LIGHT_BLACK,
    marginTop: 1,
    paddingHorizontal: 10,
    paddingVertical: 1.5,
    borderRadius: 4,
  },

  iconStyleRight: {marginRight: 15},
});
