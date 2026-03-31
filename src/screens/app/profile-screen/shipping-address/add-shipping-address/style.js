import {StyleSheet, Dimensions} from 'react-native';
import {FONT_FAMILY} from '../../../../../constants/font-family';
import {COLORS} from '../../../../../constants/colors';
var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },

  inputContainer: {
    padding: 15,
    borderBottomWidth: 10,
    borderColor: COLORS.BG,
  },
  heading: {
    fontSize: 16,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryBold,
    marginBottom: 20,
  },
  location: {
    fontSize: 16,
    color: COLORS.PRIMARY,
    fontFamily: FONT_FAMILY.primaryBold,
    marginBottom: 7.5,
  },

  fullAddr: {
    fontSize: 13,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
  },
  innerContainer: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    //  paddingHorizontal: 15,
    //  paddingVertical: 20,
  },

  borderBtnContainer: {
    flexDirection: 'row',
    marginHorizontal: 5,
    marginBottom: 20,
    marginTop: 10,
  },

  borderBtn: {
    borderWidth: 1,
    height: 20,
    alignContent: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    borderRadius: 3,
    backgroundColor: COLORS.SECONDARY,
    borderColor: COLORS.PRIMARY,
    marginRight: 20,
  },

  borderBtnTxt: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.PRIMARY,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  inactiveBorderBtn: {
    borderWidth: 1,
    height: 20,
    alignContent: 'center',
    justifyContent: 'center',

    paddingHorizontal: 15,
    borderRadius: 3,
    borderColor: COLORS.GREY,
    marginRight: 20,
  },

  inactiveBorderBtnTxt: {
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.GREY,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
