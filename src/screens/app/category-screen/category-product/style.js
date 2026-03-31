import {StyleSheet, Dimensions} from 'react-native';
import {COLORS} from '../../../../constants/colors';
import {FONT_FAMILY} from '../../../../constants/font-family';

var {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },

  catContainer: {
    width: width / 3.5,
  },

  image: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 10,
  },

  subCatImage: {
    width: 40,
    height: 40,
    resizeMode: 'stretch',
    alignSelf: 'center',
  },

  imageContainer: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },

  containerRow: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
  },

  tab: {
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 5,
    paddingVertical: 17.5,
    borderWidth: 0.25,
    borderColor: COLORS.LIGHT_GREY,
    alignItems: 'center',
  },
  tabSpace: {
    backgroundColor: COLORS.WHITE,
    flex: 1,
    borderWidth: 0.5,
    borderColor: COLORS.LIGHT_GREY,
  },

  activeTab: {
    backgroundColor: COLORS.WHITE,
    paddingVertical: 17.5,
    // borderColor: COLORS.PRIMARY,
    // borderLeftWidth: 5,
    paddingHorizontal: 5,
    alignItems: 'center',
    overflow: 'hidden',
  },

  borderLine: {
    backgroundColor: COLORS.PRIMARY,
    flex: 1,
    width: 5,
    position: 'absolute',
    left: 0,
    height: 250,
  },

  activeTabTitle: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.PRIMARY,
    textAlign: 'center',
  },

  tabTitle: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.BLACK,
    textAlign: 'center',
  },

  subCatContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: COLORS.LIGHT_GREY,
    paddingVertical: 15,
  },

  subCatTitle: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.BLACK,
    flex: 1,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterblock: {
    // height: 40,
    borderRadius: 8,
    borderWidth: 1,
    margin: 5,
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 3.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    flexDirection: 'row',
    elevation: 2.5,
    borderColor: COLORS.EXTRALIGHT_GREY,
  },
  filetname: {
    fontSize: 12,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primary,
    marginRight: 2.5,
  },
  bsHeading: {
    fontSize: 16,
    fontFamily: FONT_FAMILY.primarySemiBold,
    color: COLORS.BLACK,
    // textAlign: 'center',
    // marginTop: 5,
    marginBottom: 10,
    // flex: 1,
    paddingLeft: 15,
  },

  bsSubHeading: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.BLACK,
    //textAlign: 'center',
    // marginTop: 5,
    // marginBottom: 10,
  },

  divider: {
    height: 0.75,
    backgroundColor: COLORS.EXTRALIGHT_GREY,
    //  marginBottom: 15,
    // marginTop: 10,
  },
  ratioBtnContainer: {
    //flexDirection: 'row',
    // marginVertical: 5,
    //marginBottom: 15,
  },
  radioBtn: {
    height: 16,
    width: 16,
    backgroundColor: COLORS.WHITE,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: COLORS.PRIMARY,
    borderWidth: 1,
  },
  radioBtnListRow: {
    // flex: 1,
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 10,
  },

  selectedRadioBtn: {
    height: 10,
    width: 10,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 20,
  },
  subHeading: {
    fontSize: 13,
    fontFamily: FONT_FAMILY.primaryMedium,
    color: COLORS.BLACK,
    flex: 1,
    marginLeft: 10,
  },
  Rbsheet: {
    wrapper: {
      backgroundColor: 'rgba(0, 0, 0, 0.49)',
    },
    draggableIcon: {
      backgroundColor: '#000',
      width: 50,
    },
    container: {
      height: 250,
      borderTopRightRadius: 30,
      borderTopLeftRadius: 30,
    },
    draggableIcon: {
      backgroundColor: COLORS.PRIMARY,
    },
  },

  Rbsheet2: {
    wrapper: {
      backgroundColor: 'rgba(0, 0, 0, 0.49)',
    },
    draggableIcon: {
      backgroundColor: '#000',
      width: 50,
    },
    container: {
      height: 500,
      borderTopRightRadius: 30,
      borderTopLeftRadius: 30,
    },
    draggableIcon: {
      backgroundColor: COLORS.PRIMARY,
    },
  },
  filteractiveTab: {
    backgroundColor: COLORS.WHITE,
    paddingVertical: 17.5,
    // borderColor: COLORS.PRIMARY,
    // borderLeftWidth: 5,
    paddingHorizontal: 5,
    alignItems: 'center',
    overflow: 'hidden',
  },
  filteractiveTabTitle: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.PRIMARY,
    textAlign: 'center',
  },
  filtertab: {
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 5,
    paddingVertical: 17.5,
    borderWidth: 0.25,
    borderColor: COLORS.LIGHT_GREY,
    alignItems: 'center',
  },
  filtertabTitle: {
    fontSize: 12,
    fontFamily: FONT_FAMILY.primary,
    color: COLORS.BLACK,
    textAlign: 'center',
  },
});
