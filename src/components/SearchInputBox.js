import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../constants/colors';
import {Animated} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import RollingBar from 'react-native-rolling-bar';
import {FONT_FAMILY} from '../constants/font-family';
import {useNavigation} from '@react-navigation/native';

export default function SearchInputBox({scrollY}) {
  const navigation = useNavigation();

  const bgColor = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 140],
        outputRange: ['rgba(255,255,255,0)', 'rgba(255,255,255,1)'],
        extrapolate: 'clamp',
      })
    : 'rgba(255,255,255,1)';

  const dividerOpacity = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 140],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })
    : 1;

  const elevate = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 120],
        outputRange: [0, 4],
        extrapolate: 'clamp',
      })
    : 2;

  return (
    <Animated.View style={[styles.stickyWrapper, {backgroundColor: bgColor}]}> 
      <TouchableOpacity
        style={[styles.searchContainer, {elevation: elevate}]}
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
      <Animated.View style={[styles.container, {opacity: dividerOpacity}]}></Animated.View>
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
    elevation: 2,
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
