import {StyleSheet, Dimensions, Platform} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';
import {screenHeight} from '../../../constants/notice';

const {height, width} = Dimensions.get('window');

export default StyleSheet.create({
  conatainer: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  panelContainer: {
    flex: 1,
    paddingTop: 15,
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  subtitle: {
    fontSize: 28,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryBold,
    opacity: 0.2,
  },
  subtitle2: {
    fontSize: 16,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
    opacity: 0.2,
    marginTop: 10,
    paddingBottom: 100,
  },
  backtotop: {
    fontSize: 12,
    color: COLORS.WHITE,
    fontFamily: FONT_FAMILY.primaryBlack,
  },
  topBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  backtopBtn: {
    position: 'absolute',

    alignSelf: 'center',
    top: Platform.OS === 'ios' ? screenHeight * 0.18 : 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.BLACK,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    zIndex: 99,
  },
});
