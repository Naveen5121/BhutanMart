import {
  View,
  Text,
  Animated as RNAnimated,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import styles from './style';
import NoticeAnimation from '../notice-animation/notice-animation';
import {NoticeHeight} from '../../../constants/notice';
import {
  withCollapsibleContext,
  CollapsibleContainer,
  CollapsibleFlatList,
  CollapsibleScrollView,
  CollapsibleHeaderContainer,
  useCollapsibleContext,
} from '@r0b0t3d/react-native-collapsible';
import AnimatedHeader from '../animation/animated-header/animated-header';
import SearchInputBox from '../../../components/SearchInputBox';
import ContentContainer from '../ContentContainer/ContentContainer';
import Animated, {useAnimatedStyle, withTiming} from 'react-native-reanimated';
import {COLORS} from '../../../constants/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {AuthContext} from '../../../../auth-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import API from '../../../actions/api';

function HomeScreen({props}) {
  const navigation = useNavigation();
  const isVisible = useIsFocused();
  const {updateUserProfile, signOut} =
    React.useContext(AuthContext).authContext;
  const [isLoading, setIsLoading] = useState(true);
  // const signOutUser = async () => {
  //   try {
  //     await AsyncStorage.removeItem('userId');
  //     await AsyncStorage.removeItem('accessToken');

  //     signOut({});
  //   } catch (e) {
  //     console.log(e);
  //   }
  // };

  async function fetchData() {
    try {
      const profile = await API.getUserProfile();

      if (profile.success === 'true') {
        updateUserProfile({userProfile: profile.extraData.profile});
      } else {
        await AsyncStorage.removeItem('userId');
        await AsyncStorage.removeItem('accessToken');
        await AsyncStorage.removeItem('userType');
        signOut({});
      }

      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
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
          {/*HomeScreen Content */}
          <ContentContainer />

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

export default withCollapsibleContext(HomeScreen);
{
  /* <NoticeAnimation noticePosition={noticePosition}>
     
    </NoticeAnimation> */
}
