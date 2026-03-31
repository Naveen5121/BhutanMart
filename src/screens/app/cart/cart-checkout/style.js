import {StyleSheet, Dimensions} from 'react-native';
import {FONT_FAMILY} from '../../../../constants/font-family';
import {COLORS} from '../../../../constants/colors';
var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingTop: 10,
  },

  divider: {
    height: 0.5,
    backgroundColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
  },

  btnContainer: {
    padding: 10,
    width: 140,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    elevation: 5,
    backgroundColor: COLORS.PRIMARY,
    height: 40,
  },
  btnTxt: {
    textAlign: 'center',
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 12,
    marginHorizontal: 5,
    textTransform: 'uppercase',
  },
  bottomBtnContainer: {
    width: '100%',
    elevation: 50,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: COLORS.WHITE,
  },

  bottomBtnPrice: {
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryBold,
    fontSize: 18,
  },

  checkoutContainer: {
    padding: 20,
    borderBottomWidth: 0.5,
    borderColor: COLORS.GREY,
  },

  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  heading: {
    fontFamily: FONT_FAMILY.primaryBold,
    fontSize: 14,
    marginBottom: 15,
    color: COLORS.PRIMARY,
  },

  address: {
    fontFamily: FONT_FAMILY.primary,
    fontSize: 12,
    color: COLORS.BLACK,
  },

  paymentType: {
    fontFamily: FONT_FAMILY.primary,
    fontSize: 14,
    color: COLORS.BLACK,
  },
  onlinePayment: {
    fontFamily: FONT_FAMILY.primary,
    fontSize: 11,
    color: COLORS.GREY,
  },

  amountContainer: {
    width: '100%',
    paddingHorizontal: 20,
    marginVertical: 15,
  },

  amountRowContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginVertical: 8,
  },

  amountTitle: {
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 14,
    color: COLORS.GREY,
  },

  amount: {
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 16,
    color: COLORS.BLACK,
  },

  summaryTxt: {
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 16,
    color: COLORS.GREY,
  },

  summaryAmount: {
    fontFamily: FONT_FAMILY.primaryMedium,
    fontSize: 18,
    color: COLORS.BLACK,
  },

  methodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 10,
  },

  selectedCircle: {
    height: 20,
    width: 20,
    backgroundColor: 'green',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },

  circle: {
    height: 20,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'green',
  },
});
