import {View, Text, Image, Animated, ScrollView, Dimensions} from 'react-native';
import React, {useMemo, useEffect, useState, useRef} from 'react';
import styles from './style';
import {IMAGES} from '../../../constants/images';
import CustomBtn from '../../../components/custom-btn';
import InputBox from '../../../components/input-box';
import ArrowBtn from '../../../components/arrow-btn';
import useKeyboardOffsetHeight from '../../../components/useKeyboardOffsetHeight';
import {COLORS} from '../../../constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import {ICONS} from '../../../constants/icons';
import API from '../../../actions/api';
import ToastAlertMsg from '../../../components/toast-alert-msg';

export default function OnboardingScreen(props) {
  const bgScrollRef = useRef(null);
  const scrollXRef = useRef(0);
  const contentWidthRef = useRef(0);
  const windowWidth = Dimensions.get('window').width;

  const rows = useMemo(() => {
    const imageArray = Object.values(IMAGES); // Convert IMAGES object to an array
    const result = [];
    for (let i = 0; i < imageArray.length; i += 4) {
      result.push(imageArray.slice(i, i + 4));
    }
    return result;
  }, []);

  const keyboardOffsetHeight = useKeyboardOffsetHeight();

  const animatedValue = useRef(new Animated.Value(0)).current;
  const logoPulse = useRef(new Animated.Value(1)).current;
  const contentEnter = useRef(new Animated.Value(0)).current;
  const [phoneNo, setPhoneNo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async contact => {
    try {
      if (phoneNo && phoneNo.toString().trim().length === 10) {
        setIsLoading(true);
        const data = await API.setLoginData(contact);
        console.log('------------------data--------------');
        console.log(data);
        setIsLoading(false);

        if (data.success) {
          setIsLoading(false);
          props.navigation.navigate('OtpVerification', phoneNo);
        } else {
          ToastAlertMsg(data.message);
          setIsLoading(false);
        }
      } else {
        ToastAlertMsg('Please Enter 10 digit phone Number');
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (keyboardOffsetHeight == 0) {
      Animated.timing(animatedValue, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(animatedValue, {
        toValue: -keyboardOffsetHeight * -0.05,
        duration: 1000,
        useNativeDriver: true,
      }).start();
    }
  }, [keyboardOffsetHeight]);

  useEffect(() => {
    const timer = setInterval(() => {
      const maxOffset = Math.max(0, contentWidthRef.current - windowWidth);
      if (!maxOffset || !bgScrollRef.current) return;

      const next = scrollXRef.current + 0.8;
      scrollXRef.current = next >= maxOffset ? 0 : next;
      bgScrollRef.current.scrollTo({x: scrollXRef.current, animated: false});
    }, 16);

    return () => clearInterval(timer);
  }, [windowWidth]);

  useEffect(() => {
    Animated.timing(contentEnter, {
      toValue: 1,
      duration: 420,
      useNativeDriver: true,
    }).start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(logoPulse, {
          toValue: 1.06,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(logoPulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    pulse.start();

    return () => pulse.stop();
  }, [contentEnter, logoPulse]);

  return (
    <View style={styles.container} pointerEvents="auto">
      <ScrollView
        ref={bgScrollRef}
        horizontal
        style={styles.autoscroll}
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        onContentSizeChange={w => {
          contentWidthRef.current = w;
        }}>
        <View style={styles.gridContainer}>
          {rows.map((row, rowIndex) => (
            <MemoizedRow key={rowIndex} row={row} rowIndex={rowIndex} />
          ))}
        </View>
      </ScrollView>

      <Animated.ScrollView
        keyboardDismissMode={'on-drag'}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.subContainer}
        style={{transform: [{translateY: animatedValue}]}}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: contentEnter,
              transform: [
                {
                  translateY: contentEnter.interpolate({
                    inputRange: [0, 1],
                    outputRange: [18, 0],
                  }),
                },
              ],
            },
          ]}>
          <Animated.Image
            source={ICONS.BOY}
            style={[styles.logo, {transform: [{scale: logoPulse}]}]}
          />
          <Text style={styles.title}>Bhutan Mart</Text>
          <Text style={styles.title}></Text>
          <View style={styles.flexRow}>
            <View style={styles.numberBox}>
              <Text style={styles.num}>+91</Text>
            </View>
            <View style={{flex: 1}}>
              <InputBox
                placeholder={'Enter mobile number'}
                keyboardType="number-pad"
                icon="smartphone"
                defaultValue={phoneNo}
                onChangeText={text => setPhoneNo(text)}
                maxLength={10}
              />
            </View>
          </View>
          <CustomBtn
            title="Continue"
            //  marginVertical={40}
            // onPress={() => props.navigation.navigate('OtpVerification')}
            onPress={() => onSubmit(phoneNo)}
            isLoading={isLoading}
            disabled={phoneNo?.length !== 10}
          />
        </Animated.View>
      </Animated.ScrollView>
      {/* <CustomBtn title="Lets Start" /> */}
    </View>
  );
}

const Row = ({row, rowIndex}) => {
  return (
    <View style={styles.row}>
      {row.map((image, imgIndex) => {
        const horizontalShift = rowIndex % 2 === 0 ? -18 : 18;
        return (
          <View
            key={imgIndex}
            style={[
              styles.itemContainer,
              {transform: [{translateX: horizontalShift}]},
            ]}>
            <Image source={image} style={styles.image} />
          </View>
        );
      })}
    </View>
  );
};

const MemoizedRow = React.memo(Row);
