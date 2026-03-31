import {
  View,
  Text,
  Animated as RNAnimated,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import styles from './style';
//import NoticeAnimation from '../notice-animation/notice-animation';

import {
  withCollapsibleContext,
  CollapsibleContainer,
  CollapsibleFlatList,
  CollapsibleScrollView,
  CollapsibleHeaderContainer,
  useCollapsibleContext,
} from '@r0b0t3d/react-native-collapsible';

import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated';

import Ionicons from 'react-native-vector-icons/Ionicons';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import AnimatedHeader from '../../animation/animated-header/animated-header';
import SearchInputBox from '../../../../components/SearchInputBox';
import {COLORS} from '../../../../constants/colors';
import {AuthContext} from '../../../../../auth-context';
import API from '../../../../actions/api';

import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {NoticeHeight} from '../../../../constants/notice';
import CategoryCard from '../../../../components/category-card';

function MainCategories({props}) {
  const isVisible = useIsFocused();
  const navigation = useNavigation();
  const {updateUserProfile, signOut} =
    React.useContext(AuthContext).authContext;

  const emptyArray = Array.from({length: 8}, (_, index) => index);
  const [isLoading, setIsLoading] = useState(true);
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);
  const [category, setCategory] = useState([]);
  const [mainCategory, setMainCategory] = useState([]);
  const [banner, setBanner] = useState([]);
  const [subcategories, setSubcategories] = useState({}); // Store subcategories per main_category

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

  const NOTICE_HEIGHT = -(NoticeHeight + 12);

  const {scrollY, expand} = useCollapsibleContext();
  const previousScroll = useRef(0);

  const backToTopStyle = useAnimatedStyle(() => {
    const isScrollingUp =
      scrollY.value < previousScroll.current && scrollY.value > 180;
    const opacity = withTiming(isScrollingUp ? 1 : 0, {duration: 300});
    const translateY = withTiming(isScrollingUp ? 0 : 10, {duration: 300});

    previousScroll.current = scrollY.value;
    return {
      opacity,
      transform: [{translateY}],
    };
  });
  const noticePosition = useRef(new RNAnimated.Value(NOTICE_HEIGHT)).current;

  const slideUp = () => {
    RNAnimated.timing(noticePosition, {
      toValue: NOTICE_HEIGHT,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  };

  const slideDown = () => {
    RNAnimated.timing(noticePosition, {
      toValue: 0,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  };

  useEffect(() => {
    slideDown();
    const timeout = setTimeout(() => {
      slideUp();
    }, 3500);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    fetchData();
  }, [isVisible]);

  return (
    <View style={{flex: 1, backgroundColor: COLORS.WHITE}}>
      <Animated.View style={[styles.backtopBtn, backToTopStyle]}>
        <TouchableOpacity
          style={styles.topBtn}
          onPress={() => {
            scrollY.value = 0;
            expand();
          }}>
          <Ionicons
            name="arrow-up-circle-outline"
            color={COLORS.WHITE}
            size={12}
          />
          <Text style={styles.backtotop}>Back to Top</Text>
        </TouchableOpacity>
      </Animated.View>

      <CollapsibleContainer style={styles.panelContainer}>
        <CollapsibleHeaderContainer style={styles.transparent}>
          <AnimatedHeader
            showNotice={() => {
              slideDown();
              const timeout = setTimeout(() => {
                slideUp();
              }, 3500);
              return () => clearTimeout(timeout);
            }}
            logOut={() => {
              navigation.navigate('Labels');
            }}
          />
          <SearchInputBox />
        </CollapsibleHeaderContainer>

        <CollapsibleScrollView
          nestedScrollEnabled
          style={styles.panelContainer}
          showsVerticalScrollIndicator={false}>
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
        </CollapsibleScrollView>
      </CollapsibleContainer>
    </View>
  );
}

export default withCollapsibleContext(MainCategories);
{
  /* <NoticeAnimation noticePosition={noticePosition}>
     
    </NoticeAnimation> */
}
