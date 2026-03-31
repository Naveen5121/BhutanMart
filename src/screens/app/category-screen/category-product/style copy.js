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
    width: '20%',
    //marginRight: 5,
  },
  sidebar: {
    width: '24%',
    backgroundColor: '#fff',
    borrw: 0.8,
    borderRightColor: '#eee',
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    right: 0,
    width: 4,
    height: 80,
    top: 10,
    alignSelf: 'center',
    backgroundColor: COLORS.LIGHT_BG,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  },
  categoryBtn: {
    padding: 10,
    height: 100,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 0,
  },
  imgContainer: {
    borderRadius: 100,
    height: '50%',
    marginBottom: 10,
    width: '75%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f7',
    overflow: 'hidden',
  },
  image: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  selectedimgContainer: {
    backgroundColor: '#CFFFDB',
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
    borderLeftWidth: 5,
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
    fontSize: 10,
    fontFamily: FONT_FAMILY.primaryBold,
    color: COLORS.PRIMARY,
    textAlign: 'center',
  },

  tabTitle: {
    fontSize: 10,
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
  topContainerSkeleton: {
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 7.5,
    borderColor: COLORS.LIGHT_PURPLE,
  },
  nameSkeleton: {
    height: 20,
    width: 100,
    borderRadius: 5,
    marginBottom: 10,
  },
  infoSkeleton: {
    height: 20,
    width: 175,
    borderRadius: 5,
    marginBottom: 10,
  },
  nameContainer: {
    height: 100,
    width: 150,
  },
  skeletncard: {
    width: width / 2 - 52,
    // height: width / 1.55,
    margin: 5,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    // borderWidth: 0.5,
    // borderColor: COLORS.EXTRALIGHT_GREY,
  },
  skeletnimgContainer: {
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#E5f3f3',
    marginBottom: 8,
    // padding: 6,
  },
  skeletnaddBtn: {
    // padding: 7.5,
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    // borderBottomLeftRadius: 5,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: -25,
    width: 65,
    height: 30,
    alignSelf: 'flex-end',
    marginRight: 1.5,
  },
});
