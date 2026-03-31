import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';

const {height, width} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  itemContainer: {
    marginBottom: 12,
    marginHorizontal: 10,
    width: width * 0.26,
    height: width * 0.26,
    backgroundColor: '#e9f7f8',
    justifyContent: 'center',
    borderRadius: 25,
    alignItems: 'center',
  },
  autoscroll: {
    position: 'absolute',
    zIndex: -2,
    paddingTop: 45,
  },
  gridContainer: {
    justifyContent: 'center',
    overflow: 'visible',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  logo: {
    height: 85,
    width: 85,
    marginVertical: 10,
    alignSelf: 'center',
  },
  title: {
    fontSize: 14,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
    textAlign: 'center',
    opacity: 0.8,
  },
  subContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    //alignItems: 'center',
    marginBottom: 10,
    // paddingHorizontal: 20,
  },
  content: {
    // justifyContent: 'center',
    //alignItems: 'center',
    width: '100%',
    backgroundColor: COLORS.WHITE,
    paddingHorizontal: 20,
    paddingBottom: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  num: {
    fontSize: 14,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
  },
  numberBox: {
    flexDirection: 'row',
    padding: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginRight: 7.5,
    borderColor: '#D0D1E7',
    height: 44,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7.5,
  },
  gradientColors: {
    paddingTop: 60,
    width: '100%',
  },
});
