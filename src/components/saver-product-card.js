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
import {AirbnbRating} from 'react-native-elements';
import {screenHeight} from '../constants/notice';

export default function SimilarProductCard({
  item,
  manageWishlist,
  addToCart,
  isLoading,
  index,
  catId,
  subCatId,
}) {
  const navigation = useNavigation();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.8)).current;

  const calculateDiscount = (saleRate, mrp) => {
    if (!mrp || mrp === 0) return 0;
    const discount = ((mrp - saleRate) / mrp) * 100;
    return Math.round(parseFloat(discount.toFixed(2)));
  };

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
  const isSecondColumn = index % 2 != 0;
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('ProductDetails', {
          catId: catId,
          subCatId: subCatId,
          productId: item.product_id,
        })
      }
      // activeOpacity={1}
      // onPressIn={handlePress}
      // onPressOut={handleRelease}
      style={[styles.card, {marginRight: isSecondColumn ? 2 : 0}]}>
      <Animated.View
        style={[
          //styles.card,
          {transform: [{scale: scaleAnim}], opacity: opacityAnim},
        ]}>
        <View style={styles.imgContainer}>
          <ImageBackground source={{uri: item.image[0]}} style={styles.image} />
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={addToCart}>
          <Text style={styles.addBtnTxt}>Add</Text>
        </TouchableOpacity>
        <View style={{padding: 7.5}}>
          <Text numberOfLines={3} style={styles.productName}>
            {item.name}
          </Text>
          {/*<View style={styles.rateContainer}>
            <AirbnbRating
              size={10}
              showRating={false}
              count={5}
              defaultRating={4.5}
              starContainerStyle={{gap: -1}}
            />
            <Text style={styles.ratenumber}>(205)</Text>
          </View> */}
          {/* <Text style={styles.wieght}>{item.weight}</Text> */}
          <View style={{flexDirection: 'row', marginTop: 2}}>
            <View>
              <Text numberOfLines={1} style={styles.discount}>
                {calculateDiscount(item.salerate, item.mrp)}% OFF
              </Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>₹{item.salerate} </Text>
                <Text style={styles.mrp}>MRP ₹{item.mrp}</Text>
              </View>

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
  // image: {
  //   width: '100%',
  //   height: '80%',
  //   resizeMode: 'contain',
  // },
  // imgContainer: {
  //   width: '100%',
  //   height: 150,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   borderRadius: 10,
  //   backgroundColor: '#E5f3f3',
  //   marginBottom: 8,
  //   // padding: 6,
  // },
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
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.GREY,
    textDecorationLine: 'line-through',
  },

  mrp: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.DARK_GREY,
    textDecorationLine: 'line-through',
  },

  card: {
    width: '32%',
    // height: width / 1.55,
    // margin: 4,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    borderRadius: 10,
    marginBottom: 5,
    // marginLeft: 10,
    borderWidth: 0.5,
    borderColor: COLORS.EXTRALIGHT_GREY,
  },
  imgContainer: {
    height: screenHeight * 0.12,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  image: {
    height: '100%',
    width: '100%',
    aspectRatio: 1 / 1,
    resizeMode: 'contain',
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
  ratenumber: {
    fontSize: 8,
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.primary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discount: {
    fontSize: 12,
    color: COLORS.GREEN,
    fontFamily: FONT_FAMILY.primaryMedium,
  },
});
