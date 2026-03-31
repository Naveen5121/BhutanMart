import {StyleSheet} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    backgroundColor: COLORS.WHITE,
    //  justifyContent: 'space-between',
  },

  title: {
    fontSize: 13.5,
    fontFamily: FONT_FAMILY.PRIMARY,
    color: COLORS.GREY,
    marginBottom: 10,
  },

  heading: {
    fontSize: 24,
    fontFamily: FONT_FAMILY.PRIMARY_SEMI_BOLD,
    color: COLORS.BLACK,
  },

  flexRow: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 20,
    // marginBottom: 50,
  },

  signInOptions: {fontSize: 13, fontFamily: FONT_FAMILY.primary},

  signUp: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    color: COLORS.BLACK,
  },

  joinUs: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.PRIMARY_SEMI_BOLD,
    color: COLORS.PRIMARY,
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  line: {
    flex: 1,
    borderColor: '#E5E7EB',
    borderWidth: 0.2,
  },
  or: {
    fontSize: 13,
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.PRIMARY,
    marginHorizontal: 15,
    marginBottom: 2,
  },
  socialBtn: {
    height: 56,
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.EXTRALIGHT_GREY,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    borderRadius: 10,
  },
  socialBtnicon: {
    height: 25,
    width: 25,
    marginRight: 10,
  },
  socialBtntxt: {
    fontSize: 13,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.PRIMARY_MEDIUM,
    marginTop: 2,
  },

  logo: {
    height: 100,
    width: 95,
    // alignSelf: 'center',
    // resizeMode: 'contain',
    // marginVertical: 30,
    // backgroundColor: 'red',
    marginBottom: 20,
    marginTop: 10,
  },
});
