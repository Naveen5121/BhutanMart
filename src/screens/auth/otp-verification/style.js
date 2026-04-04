import {StyleSheet, Dimensions, StatusBar} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';

var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    backgroundColor: COLORS.WHITE,
    padding: 25,
    flex: 1,
    justifyContent: 'space-between',
  },

  backContainer: {
    marginTop: 20,
    marginLeft: -2,
  },

  titleContainer: {
    backgroundColor: COLORS.LIGHT_PURPLE,
    padding: 10,
    borderRadius: 5,
    marginBottom: 50,
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.primary,
    color: '#626470',
    flex: 1,
    marginRight: 15,
  },
  code: {
    fontSize: 16,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
    textAlign: 'center',
  },
  heading: {
    fontSize: 19,
    fontFamily: FONT_FAMILY.primarySemiBold,
    color: COLORS.BLACK,
    //marginBottom: 10,
    marginTop: 30,
  },

  tc: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.DARK_GREY,
    textDecorationLine: 'underline',
  },

  resendCode: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.SECONDARY,
    textAlign: 'center',
    // marginRight: 8,
    marginTop: 5,
  },

  otpInput: {
    height: 75,
    marginLeft: 5,
    marginRight: 5,
    alignItems: 'center',
    // backgroundColor: 'red',
    // width: width - 150,
  },
  singleOtpInput: {
    color: COLORS.PRIMARY,
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    height: 50,
    fontSize: 22,
    width: width - 120,
    fontFamily: FONT_FAMILY.primarySemiBold,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },

  underlineStyleBase: {
    color: COLORS.PRIMARY,
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    height: 50,
    fontSize: 20,
    width: 50,
    fontWeight: 'bold',
  },

  underlineStyleHighLighted: {
    borderColor: COLORS.PRIMARY,
    color: COLORS.PRIMARY,
  },
});
