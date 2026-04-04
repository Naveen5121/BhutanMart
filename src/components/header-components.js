import {DrawerActions, useNavigation} from '@react-navigation/native';
import React from 'react';
import {StyleSheet, TouchableOpacity, Image, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import {ICONS} from '../constants/icons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Fontisto from 'react-native-vector-icons/Fontisto';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import {AuthContext} from '../../auth-context';

const GradientBackground = () => (
  <LinearGradient
    colors={[COLORS.PRIMARY, COLORS.GREY]}
    style={StyleSheet.absoluteFill}
    start={{x: 0, y: 0}}
    end={{x: 1, y: 0}}
  />
);

const DrawerMenu = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.iconStyleRight}
      onPress={() => {
        navigation.dispatch(DrawerActions.toggleDrawer());
      }}>
      <FontAwesome name="bars" color={COLORS.WHITE} size={20} />
    </TouchableOpacity>
  );
};

const NotificationIcon = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity style={styles.iconStyleRight} onPress={() => {}}>
      <Ionicons name="notifications-outline" color={COLORS.PRIMARY} size={20} />
    </TouchableOpacity>
  );
};

const WalletIcon = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.iconStyleRight}
      //  onPress={() => navigation.navigate('Wallet')}
    >
      <Fontisto name="wallet" size={22} color={COLORS.PRIMARY} />
    </TouchableOpacity>
  );
};

const CartIcon = () => {
  const navigation = useNavigation();
  const {cartCount} = React.useContext(AuthContext);
  return (
    <TouchableOpacity
      style={{marginLeft: 15}}
      onPress={() => {
        navigation.navigate('Cart');
      }}>
      <Ionicons name="cart-outline" color={COLORS.PRIMARY} size={22} />
      {cartCount > 0 && (
        <View style={styles.cartBadgeContainer}>
          <Text style={styles.cartBadgeText}>{cartCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const SearchIcon = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.iconStyleRight}
      onPress={() => {
        navigation.navigate('Search');
      }}>
      <Feather name="search" color={COLORS.PRIMARY} size={24} />
    </TouchableOpacity>
  );
};

const GoBack = () => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => {
        navigation.goBack();
      }}>
      <Feather name="arrow-left" color={COLORS.BLACK} size={24} />
    </TouchableOpacity>
  );
};

const SelectedLocation = () => {
  const {location} = React.useContext(AuthContext);
  console.log('loaction data' + location);

  const getLocalityAndPinCode = addressComponents => {
    if (!addressComponents) return {locality: '', pinCode: ''};

    let locality = '';
    let pinCode = '';

    addressComponents.forEach(component => {
      if (component.types.includes('locality')) {
        // Change 'sublocality_level_1' to 'locality'
        locality = component.long_name;
      }
      if (component.types.includes('postal_code')) {
        pinCode = component.long_name;
      }
    });

    return {locality, pinCode};
  };

  const result = location
    ? getLocalityAndPinCode(location?.address_components)
    : {locality: '', pinCode: ''};

  return (
    <View style={{}}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text style={styles.location} numberOfLines={1}>
          {result.locality && result.pinCode
            ? `${result?.locality}, ${result?.pinCode}`
            : 'Select Location'}
        </Text>
      </View>
    </View>
  );
};

export {
  GradientBackground,
  DrawerMenu,
  GoBack,
  CartIcon,
  NotificationIcon,
  WalletIcon,
  SelectedLocation,
  SearchIcon,
};

const styles = StyleSheet.create({
  iconStyleLeft: {height: 14, width: 20, marginLeft: 15},
  iconStyleRight: {marginRight: 15},
  back: {height: 16, width: 15, marginLeft: 20},
  filter: {height: 17.5, width: 17.5, marginRight: 15, resizeMode: 'stretch'},
  menu: {marginLeft: 5},
  text: {
    fontFamily: FONT_FAMILY.primaryBold,
    fontSize: 15,
    color: COLORS.WHITE,
    marginLeft: 5,
  },

  cartCountContainer: {
    position: 'absolute',
    backgroundColor: 'red',
    borderRadius: 20,
    height: 15,
    width: 15,
    alignItems: 'center',
    justifyContent: 'center',
    top: -5,
    right: -5,
  },

  cartCount: {
    fontSize: 9,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.WHITE,
  },
  cartBadgeContainer: {
    position: 'absolute',
    right: -10,
    top: -5,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: COLORS.RED,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: COLORS.WHITE,
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryBold,
  },
  location: {
    fontSize: 13,
    color: COLORS.PRIMARY,
    fontFamily: FONT_FAMILY.primaryMedium,
  },
  icon: {height: 25, width: 25, resizeMode: 'contain'},
});
