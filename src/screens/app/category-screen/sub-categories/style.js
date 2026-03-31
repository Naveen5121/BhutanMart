import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../../constants/colors';
import {FONT_FAMILY} from '../../../../constants/font-family';

const {height, width} = Dimensions.get('window');

export default StyleSheet.create({
  conatiner: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 10,
  },
  catSkeleton: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 10,
  },
  titleSkeleton: {
    height: 20,
    width: 75,
    borderRadius: 5,
    marginTop: 10,
  },
  skeltoncatContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    //backgroundColor: 'red',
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
  heading: {
    fontSize: 14,
    color: COLORS.PRIMARY,
    fontFamily: FONT_FAMILY.primarySemiBold,
    marginBottom: 10,
  },
  nodata: {
    fontSize: 12,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primary,
  },
});
