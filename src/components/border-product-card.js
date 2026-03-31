import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import Ionicons from 'react-native-vector-icons/Ionicons';
var {width, height} = Dimensions.get('window');
import {useNavigation} from '@react-navigation/native';

import ImageLoader from './image-loader';

export default function BorderProductCard({
  item,
  manageWishlist,
  addToCart,
  isLoading,
}) {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProductDetails', item.product_id)}
      style={styles.card}>
      <ImageLoader image={item.image[0]} style={styles.image} />
      <View style={{padding: 7.5}}>
        <Text numberOfLines={1} style={styles.productName}>
          {item.name}
        </Text>
        <View style={{flexDirection: 'row', marginTop: 2}}>
          <Text style={styles.price}>₹{item.salerate}</Text>
          <Text numberOfLines={1} style={styles.qty}>
            {item.weight}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    height: width / 4,
    width: width / 4,
    alignSelf: 'center',
    marginTop: 7.5,
    resizeMode: 'contain',
  },

  productName: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,
  },
  qty: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.GREY,
  },

  price: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.PRIMARY,
    flex: 1,
  },

  mrp: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.DARK_GREY,
    textDecorationLine: 'line-through',
  },

  card: {
    width: width / 2.8,

    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    borderWidth: 0.5,
    borderColor: COLORS.EXTRALIGHT_GREY,
  },

  wishlist: {
    backgroundColor: COLORS.WHITE,

    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    position: 'absolute',
    right: 10,
    top: 10,
  },

  btnTxt: {
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.WHITE,
    fontSize: 12,
    marginLeft: 5,
  },

  btn: {
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    height: 27.5,
  },
});
