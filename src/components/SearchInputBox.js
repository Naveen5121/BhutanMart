import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../constants/colors';
import Animated from 'react-native-reanimated';
import Ionicons from 'react-native-vector-icons/Ionicons';
import RollingBar from 'react-native-rolling-bar';
import {FONT_FAMILY} from '../constants/font-family';
import {useNavigation} from '@react-navigation/native';

export default function SearchInputBox(props) {
  const navigation = useNavigation();

  return (
    <Animated.View style={styles.stickyWrapper}>
      <TouchableOpacity
        style={styles.searchContainer}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Search')}>
        <Ionicons name="search" size={20} color={COLORS.BLACK} />
        <RollingBar
          defaultStyle={false}
          customStyle={styles.rolingtxt}
          interval={3000}>
          <Text style={styles.searchtxt}>Search Sweets</Text>
          <Text style={styles.searchtxt}>Search for ata,dal,rice</Text>
          <Text style={styles.searchtxt}>Search milk</Text>
          <Text style={styles.searchtxt}>Search choclate</Text>
        </RollingBar>

        {/*  
           <View style={styles.devider} />
          <Ionicons name="mic" size={20} color={COLORS.BLACK} /> */}
      </TouchableOpacity>
      <Animated.View style={styles.container}></Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 15,
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.LIGHT_GREY,
  },
  stickyWrapper: {
    backgroundColor: COLORS.WHITE,
  },
  searchContainer: {
    backgroundColor: '#f6f7f8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    borderWidth: 0.6,
    paddingHorizontal: 10,
    marginHorizontal: 10,
    overflow: 'hidden',
    marginTop: 20,
    borderColor: COLORS.EXTRALIGHT_GREY,
    elevation: 2.5,
  },
  rolingtxt: {width: '90%', height: 50, paddingLeft: 10},
  searchtxt: {
    fontSize: 12,
    color: COLORS.GREY,
    fontFamily: FONT_FAMILY.primary,
  },
  devider: {
    width: 1,
    height: 24,
    backgroundColor: '#ddd',
  },
});
