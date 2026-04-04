import React, {useRef} from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  ImageBackground,
  Animated,
} from 'react-native';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import Ionicons from 'react-native-vector-icons/Ionicons';
var {width, height} = Dimensions.get('window');
import {useNavigation} from '@react-navigation/native';

//import ImageLoader from './image-loader';

export default function BorderProductCard({
  item,
  manageWishlist,
  addToCart,
  isLoading,
}) {
  const navigation = useNavigation();

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.8)).current;

  const handlePress = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1.1, // Scale up slightly
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleRelease = () => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1, // Return to normal size
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.8,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('ProductDetails')}
      activeOpacity={1}
      onPressIn={handlePress}
      onPressOut={handleRelease}
      // style={styles.card}
    >
      <Animated.View
        style={[
          styles.card,
          {transform: [{scale: scaleAnim}], opacity: opacityAnim},
        ]}>
        <View style={styles.imgContainer}>
          <ImageBackground source={{uri: item.image[0]}} style={styles.image} />
        </View>
        <TouchableOpacity style={styles.addBtn}>
          <Text style={styles.addBtnTxt}>Add</Text>
        </TouchableOpacity>
        <View style={{padding: 7.5}}>
          <Text numberOfLines={2} style={styles.productName}>
            {item.name}
          </Text>
          <View style={styles.rateContainer}>
            <View style={styles.starsContainer}>
              {[1, 2, 3, 4, 5].map(star => (
                <Ionicons key={star} name="star" size={10} color={COLORS.GOLDEN} />
              ))}
            </View>
            <Text style={styles.ratenumber}>(205)</Text>
          </View>
          <Text style={styles.wieght}>1 Pcs</Text>
          <View style={{flexDirection: 'row', marginTop: 2}}>
            <View>
              <Text style={styles.price}>₹{item.salerate}</Text>
              <Text numberOfLines={1} style={styles.qty}>
                {item.weight}
              </Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '80%',
    resizeMode: 'contain',
  },
  imgContainer: {
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#E5f3f3',
    marginBottom: 8,
    // padding: 6,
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
  },

  mrp: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.DARK_GREY,
    textDecorationLine: 'line-through',
  },

  card: {
    width: width / 2 - 52,
    // height: width / 1.55,
    margin: 4,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    // borderWidth: 0.5,
    // borderColor: COLORS.EXTRALIGHT_GREY,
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
  wieght: {
    fontSize: 12,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primary,
  },
  addBtn: {
    // padding: 7.5,
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    // borderBottomLeftRadius: 5,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: -25,
    width: 65,
    height: 30,
    alignSelf: 'flex-end',
    marginRight: 1.5,
    borderColor: COLORS.PRIMARY,
    borderWidth: 0.8,
  },
  addBtnTxt: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primarySemiBold,
    color: COLORS.PRIMARY,
  },
  rateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },
  ratenumber: {
    fontSize: 8,
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.primary,
  },
});
