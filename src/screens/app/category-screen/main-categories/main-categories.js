import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import styles from './style';
//import NoticeAnimation from '../notice-animation/notice-animation';

import Ionicons from 'react-native-vector-icons/Ionicons';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import AnimatedHeader from '../../animation/animated-header/animated-header';
import SearchInputBox from '../../../../components/SearchInputBox';
import {COLORS} from '../../../../constants/colors';
import {AuthContext} from '../../../../../auth-context';
import API from '../../../../actions/api';
import ToastAlertMsg from '../../../../components/toast-alert-msg';

import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import CategoryCard from '../../../../components/category-card';

function MainCategories({props}) {
  const isVisible = useIsFocused();
  const navigation = useNavigation();
  const {updateUserProfile, signOut} =
    React.useContext(AuthContext).authContext;

  const emptyArray = Array.from({length: 8}, (_, index) => index);
  const [isLoading, setIsLoading] = useState(true);
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [category, setCategory] = useState([]);
  const [mainCategory, setMainCategory] = useState([]);
  const [banner, setBanner] = useState([]);
  const [subcategories, setSubcategories] = useState({}); // Store subcategories per main_category
  const scrollRef = useRef(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const backToTopAnim = useRef(new Animated.Value(0)).current;
  const screenEnterAnim = useRef(new Animated.Value(0)).current;

  async function fetchData() {
    setIsCategoryLoading(true);
    try {
      const main_cat = await API.getMainCategories();
      const cat = await API.getCategories();
      const bannerData = await API.getBannerImages();
      const profile = await API.getUserProfile();

      if (profile.success === 'true') {
        updateUserProfile({userProfile: profile.extraData.profile});
      } else {
        signOut({});
      }

      if (bannerData.success === 'true') {
        setBanner(bannerData.extraData.banner);
      }

      if (main_cat.success === 'true') {
        setMainCategory(main_cat.extraData.main_category);
        fetchAllSubcategories(main_cat.extraData.main_category); // Fetch all subcategories at once
      }

      if (cat.success === 'true') {
        setCategory(cat.extraData.category);
      } else {
        ToastAlertMsg('Something Went Wrong');
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
      setIsCategoryLoading(false);
    }
  }

  async function fetchAllSubcategories(mainCategories) {
    let subcategoriesData = {};

    for (const category of mainCategories) {
      try {
        const response = await API.getCategoryByMainCategoriesId(category.id);
        if (response.success === 'true') {
          subcategoriesData[category.id] = response.extraData.category; // Store subcategories by main_category ID
        } else {
          subcategoriesData[category.id] = []; // No subcategories found
        }
      } catch (error) {
        console.log(error);
        subcategoriesData[category.id] = [];
      }
    }

    setSubcategories(subcategoriesData);
  }

  useEffect(() => {
    fetchData();
  }, [isVisible]);

  useEffect(() => {
    Animated.timing(backToTopAnim, {
      toValue: showBackToTop ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [showBackToTop, backToTopAnim]);

  useEffect(() => {
    Animated.timing(screenEnterAnim, {
      toValue: 1,
      duration: 380,
      useNativeDriver: true,
    }).start();
  }, [screenEnterAnim]);

  return (
    <View style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Animated.View
        pointerEvents={showBackToTop ? 'auto' : 'none'}
        style={[
          styles.backtopBtn,
          {
            opacity: backToTopAnim,
            transform: [
              {
                translateY: backToTopAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [10, 0],
                }),
              },
            ],
          },
        ]}>
        <TouchableOpacity
          style={styles.topBtn}
          onPress={() => scrollRef.current?.scrollTo({y: 0, animated: true})}>
          <Ionicons
            name="arrow-up-circle-outline"
            color={COLORS.WHITE}
            size={12}
          />
          <Text style={styles.backtotop}>Back to Top</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        style={[
          styles.panelContainer,
          {
            opacity: screenEnterAnim,
            transform: [
              {
                translateY: screenEnterAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [14, 0],
                }),
              },
            ],
          },
        ]}>
        <View style={styles.transparent}>
          <AnimatedHeader
            scrollY={scrollY}
            showNotice={() => {}}
            logOut={() => {
              navigation.navigate('Labels');
            }}
          />
          <SearchInputBox scrollY={scrollY} />
        </View>

        <Animated.ScrollView
          ref={scrollRef}
          nestedScrollEnabled
          style={styles.panelContainer}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {y: scrollY}}}],
            {
              useNativeDriver: false,
              listener: event => {
                const y = event.nativeEvent.contentOffset.y;
                setShowBackToTop(y > 180);
              },
            },
          )}
          scrollEventThrottle={16}>
          {/*Categories Content */}
          <View style={{paddingHorizontal: 10}}>
            {isCategoryLoading ? (
              <View style={styles.skeltoncatContainer}>
                {emptyArray.map((_, i) => (
                  <View style={styles.catSkeleton} key={i}>
                    <SkeletonPlaceholder
                      borderRadius={4}
                      backgroundColor={COLORS.LIGHT_PURPLE}
                      highlightColor={'#F9F8F8'}>
                      <View style={{alignItems: 'center'}}>
                        <View
                          style={{height: 65, width: 60, borderRadius: 5}}
                        />
                        <View style={styles.titleSkeleton} />
                      </View>
                    </SkeletonPlaceholder>
                  </View>
                ))}
              </View>
            ) : (
              mainCategory.map((data, i) => (
                <View key={i}>
                  <Text style={styles.heading}>
                    {data.main_category_name.trim()}
                  </Text>
                  {subcategories[data.id]?.length > 0 ? (
                    <CategoryCard data={subcategories[data.id]} />
                  ) : null}
                </View>
              ))
            )}
          </View>

          <View style={{backgroundColor: '#f8f8f8', padding: 20}}>
            <Text style={styles.subtitle}>Indias Last minut App</Text>
            <Text style={styles.subtitle2}>
              Developed By Alpine Technologies
            </Text>
          </View>
        </Animated.ScrollView>
      </Animated.View>
    </View>
  );
}

export default MainCategories;
{
  /* <NoticeAnimation noticePosition={noticePosition}>
     
    </NoticeAnimation> */
}
