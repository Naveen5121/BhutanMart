import {StyleSheet} from 'react-native';
import {COLORS} from '../../../../constants/colors';
import {FONT_FAMILY} from '../../../../constants/font-family';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  bottomBtn: {
    backgroundColor: COLORS.WHITE,
    padding: 15,
    elevation: 50,
  },
  btnTitle: {
    fontSize: 14,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.WHITE,
    marginTop: 5,
    textAlign: 'center',
  },
});
