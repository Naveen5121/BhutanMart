import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {AuthContext} from '../../auth-context';

import API from '../actions/api';
import {COLORS} from '../constants/colors';
import {color} from 'react-native-elements/dist/helpers';
import {FONT_FAMILY} from '../constants/font-family';
import Feather from 'react-native-vector-icons/Feather';

export default function FloatingCartButton() {
  const isVisible = useIsFocused();

  const navigation = useNavigation();
  //const [cartCount, setCartCount] = useState(0);
  const [showFloating, setShowFloating] = useState(false);
  const translateY = useState(new Animated.Value(100))[0];
  const {cartCount} = React.useContext(AuthContext);
  const {updateCartCount} = useContext(AuthContext).authContext;
  const [cartImage, setCartImage] = useState(null);

  async function updateCart() {
    try {
      const cart = await API.getCartList();
      console.log(cart);

      if (cart.success === 'true') {
        updateCartCount({cartCount: cart.extraData.cart.length});
        if (cart.extraData.cart.length > 0) {
          setCartImage(cart.extraData.cart[0].image);
        }
      } else {
        updateCartCount({cartCount: 0});
        setCartImage(null);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (cartCount > 0) {
      setShowFloating(true);
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      setShowFloating(false);
    }
  }, [cartCount]);

  useEffect(() => {
    updateCart();
  }, [isVisible, cartCount]);

  return showFloating ? (
    <Animated.View style={[styles.floatingCart, {transform: [{translateY}]}]}>
      <TouchableOpacity
        style={styles.floatingCartBtn}
        onPress={() => navigation.navigate('Cart')}>
        {cartImage && (
          <Image
            source={{uri: cartImage}}
            style={styles.cartImage}
            resizeMode="contain"
          />
        )}
        {/*  <Ionicons name="cart-outline" size={20} color={COLORS.WHITE} /> */}
        <View style={{flex: 1}}>
          <Text style={styles.viewTxt}>View Cart</Text>
          <Text style={styles.viewTxt}>{cartCount} Items</Text>
        </View>
        <View style={styles.iconContainer}>
          <Feather name="chevron-right" size={20} color={COLORS.WHITE} />
        </View>
        {/* <View style={styles.cartCountWrapper}>
          <Text style={styles.cartCount}>{cartCount}</Text>
        </View> */}
      </TouchableOpacity>
    </Animated.View>
  ) : null;
}

const styles = StyleSheet.create({
  floatingCart: {
    position: 'absolute',
    bottom: 80,
    right: 120,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 50,
    width: 162,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  floatingCartBtn: {
    width: '100%',
    height: '100%',
    //justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    flexDirection: 'row',
    paddingLeft: 10,
    paddingRight: 5,
  },
  cartCountWrapper: {
    position: 'absolute',
    top: -5,
    right: 30,
    backgroundColor: COLORS.WHITE,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  viewTxt: {
    fontSize: 12,
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.primaryMedium,
    //textAlign: 'center',
  },
  cartCount: {
    color: COLORS.WHITE,
    fontSize: 12,

    fontFamily: FONT_FAMILY.primaryBold,
  },
  cartImage: {
    width: 24,
    height: 24,
    marginRight: 8,
    borderRadius: 4,
    backgroundColor: COLORS.WHITE,
  },
  iconContainer: {
    width: 35,
    height: 35,
    marginRight: 5,
    borderRadius: 35,
    backgroundColor: '#C6373C',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
