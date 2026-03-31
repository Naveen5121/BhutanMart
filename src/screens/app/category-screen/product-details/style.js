import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../../constants/colors';
import {FONT_FAMILY} from '../../../../constants/font-family';

var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    //padding: 15,
  },

  toggleBtnContainer: {
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    //alignSelf: 'center',
  },
  qty: {
    fontFamily: FONT_FAMILY.primaryBold,
    marginHorizontal: 20,
    fontSize: 16,
    color: COLORS.BLACK,
  },

  toggleBtn: {
    alignItems: 'center',
    backgroundColor: COLORS.PRIMARY,
    height: 30,
    width: 30,
    borderRadius: 5,
    justifyContent: 'center',
  },

  productName: {
    fontSize: 16,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,
    // textAlign: 'center',
  },
  weight: {
    fontSize: 12,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primary,
  },
  about: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.GREY,
    // textAlign: 'center',
  },

  heading: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryBold,
    // textAlign: 'center',
    color: COLORS.DARK_GREY,
    marginVertical: 5,
    marginTop: 15,
    letterSpacing: 0.4,
  },

  heading2: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryBold,
    // textAlign: 'center',
    color: COLORS.BLACK,
    marginVertical: 5,
    //  marginTop: 15,
    letterSpacing: 0.4,
  },

  desc: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.GREY,
    marginBottom: 15,
  },

  price: {
    fontSize: 16,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,

    // textAlign: 'center',
  },

  mrp: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.GREY,
    textDecorationLine: 'line-through',
  },
  discount: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.SECONDARY,
    paddingHorizontal: 10,
    textAlign: 'center',
    backgroundColor: COLORS.LIGHT_SKY_BLUE,
    marginLeft: 8,
    borderRadius: 4,
  },

  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.WHITE,
    elevation: 20,
    padding: 10,
  },

  heart: {
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    paddingHorizontal: 20,
    elevation: 2,
    borderRadius: 5,
    marginRight: 10,
  },

  btn: {
    backgroundColor: COLORS.PRIMARY,
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    //paddingVertical: 15,
    flex: 1,
    justifyContent: 'center',
    borderRadius: 5,
    elevation: 5,
    height: 47.5,
  },

  btnTxt: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.WHITE,
    marginLeft: 7.5,
  },
  floatingCart: {
    position: 'absolute',
    bottom: 80,
    right: 130,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 10,
    width: 150,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  floatingCartBtn: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  floatingCartdelBtn: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartCountWrapper: {
    position: 'absolute',
    top: -1,
    right: 30,
    backgroundColor: COLORS.WHITE,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  cartCount: {
    color: COLORS.BLACK,
    fontSize: 12,
    fontWeight: 'bold',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    //backgroundColor: 'red',
    //paddingLeft: 5,
  },
});
