import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import styles from './style';
import AnimatedHeader from '../animation/animated-header/animated-header';
import SearchInputBox from '../../../components/SearchInputBox';
import ContentContainer from '../ContentContainer/ContentContainer';
import {COLORS} from '../../../constants/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {AuthContext} from '../../../../auth-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import API from '../../../actions/api';

function HomeScreen(props) {
  const navigation = useNavigation();
  const isVisible = useIsFocused();
  const context = React.useContext(AuthContext);
  const {updateUserProfile, signOut} = context?.authContext || {};

  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const scrollRef = useRef(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const backToTopAnim = useRef(new Animated.Value(0)).current;
  const screenEnterAnim = useRef(new Animated.Value(0)).current;

  async function fetchData() {
    try {
      const profile = await API.getUserProfile();

      if (profile.success === 'true') {
        updateUserProfile &&
          updateUserProfile({userProfile: profile.extraData.profile});
      } else {
        await AsyncStorage.removeItem('userId');
        await AsyncStorage.removeItem('accessToken');
        await AsyncStorage.removeItem('userType');
        signOut && signOut({});
      }

      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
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
          <ContentContainer />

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

export default HomeScreen;
