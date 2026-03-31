import {StyleSheet, Dimensions, StatusBar} from 'react-native';
import {COLORS} from '../../../../constants/colors';
import {FONT_FAMILY} from '../../../../constants/font-family';

const {height, width} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    //padding: 20,
    //  paddingTop: StatusBar.currentHeight,
  },

  name: {
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,
    fontSize: 20,
    marginBottom: 10,
  },
  qty: {
    fontSize: 12,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primary,
  },
  descriptionRow: {
    flexDirection: 'row',
    // alignItems: 'center',
  },
  descheading: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primarySemiBold,
    color: COLORS.BLACK,
    marginBottom: 5,
    flex: 1,
  },
  desc: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.DARK_GREY,
    marginBottom: 5,
    flex: 1,
  },
  heading: {
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,
    fontSize: 15,
    marginBottom: 10,
  },
  price: {
    fontSize: 18,
    fontFamily: FONT_FAMILY.primaryBlack,
    color: COLORS.PRIMARY,
    marginBottom: 2.5,
  },
  mrp: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.DARK_GREY,
    textDecorationLine: 'line-through',
    marginRight: 5,
  },
  productInfo: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: 'orange',
    paddingVertical: 2.5,
    backgroundColor: '#f6f7f8',
    paddingHorizontal: 5,
  },
  tag: {
    padding: 5,
    paddingHorizontal: 15,
    backgroundColor: COLORS.SECONDARY,
    alignSelf: 'flex-start',
    borderRadius: 5,
    fontSize: 11,
    fontFamily: FONT_FAMILY.primarySemiBold,
    color: COLORS.BLACK,
    marginBottom: 10,
  },
  colorImage: {
    height: 75,
    width: 60,
    //backgroundColor: COLORS.PRIMARY,
    borderRadius: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.EXTRALIGHT_GREY,
    marginRight: 10,
  },
  sizeBox: {
    height: 40,
    width: 40,
    backgroundColor: COLORS.BG,
    borderRadius: 5,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.EXTRALIGHT_GREY,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  size: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primarySemiBold,
    color: COLORS.BLACK,
  },

  infoContainer: {
    padding: 15,
    borderBottomWidth: 10,
    borderColor: COLORS.BG,
  },
  info: {
    flex: 1,
    textAlign: 'center',
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.BLACK,
    fontSize: 12,
    borderWidth: 1,
    borderColor: COLORS.BG,
    paddingTop: 20,
    paddingBottom: 17.5,
    //marginVertical: 10,
  },
  bottomContainer: {
    padding: 10,
    backgroundColor: COLORS.WHITE,
    elevation: 5,
  },

  wishlist: {
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    paddingHorizontal: 20,
    elevation: 2,
    borderRadius: 5,
    marginRight: 10,
  },

  cartBtn: {
    backgroundColor: COLORS.PRIMARY,
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingVertical: 10,
    flex: 1,
    justifyContent: 'center',
    borderRadius: 5,
    elevation: 5,
  },

  cartBtnTxt: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.WHITE,
    marginLeft: 10,
    marginTop: 2,
  },
  username: {
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 12,
    marginLeft: 5,
  },

  rating: {
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.primaryBold,
    fontSize: 12,
    marginRight: 5,
    marginTop: 1,
  },

  ratingCount: {
    color: COLORS.DARK_GREY,
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 12,
    marginRight: 5,
  },

  ratingReviewCount: {
    color: COLORS.DARK_GREY,
    fontFamily: FONT_FAMILY.primarySemiBold,
    fontSize: 10,
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    backgroundColor: 'green',
    paddingHorizontal: 10,
    paddingVertical: 2.5,
    borderRadius: 20,
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginRight: 10,
  },

  ratingRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  totalRating: {
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryBold,
    fontSize: 36,
    marginRight: 5,
  },

  ratingHeading: {
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primarySemiBold,
    fontSize: 11,
    minWidth: 55,
  },

  ratingValue: {
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primarySemiBold,
    fontSize: 11,
    minWidth: 10,
    textAlign: 'right',
  },

  progressbar: {
    borderRadius: 10,
    marginHorizontal: 7.5,
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2.5,
  },

  userRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },

  ratingStatus: {
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 12,
    marginRight: 7.5,
  },

  postedOn: {
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 11,
    marginRight: 7.5,
  },

  comment: {
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 14,
  },
});
