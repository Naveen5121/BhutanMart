import React, {useEffect, useState} from 'react';
import {View, Text, Image, StatusBar, TouchableOpacity} from 'react-native';

import styles from './style';
import {COLORS} from '../../../constants/colors';
import CustomBtn from '../../../components/custom-btn';
import Feather from 'react-native-vector-icons/Feather';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import {AuthContext} from '../../../../auth-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ArrowBtn from '../../../components/arrow-btn';
import API from '../../../action/api';
import ToastAlertMsg from '../../../components/toast-alert-msg';
import ActivityLoader from '../../../components/activity-loader';

export default function OtpVerification(props) {
  const {signIn} = React.useContext(AuthContext);
  const [timer, setTimer] = useState(false);
  const [seconds, setSeconds] = useState(30);

  //const {signIn} = React.useContext(AuthContext).authContext;
  const phoneNo = props.route.params;
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async () => {
    try {
      if (otp) {
        setIsLoading(true);
        const data = await API.setVerifyOtp(phoneNo, otp);
        console.log(data);

        if (data.requestStatus) {
          if (data.isExistingUser) {
            await AsyncStorage.setItem('userId', data.uid);
            await AsyncStorage.setItem('accessToken', data.accessToken);
            await AsyncStorage.setItem('refreshToken', data.refreshToken);

            signIn({token: data.token, id: data.user_id});
            setIsLoading(false);
          } else {
            console.log('Sign Up');
            setIsLoading(false);
          }
        } else {
          ToastAlertMsg(data.message);
          setIsLoading(false);
        }
      } else {
        ToastAlertMsg('Please Enter OTP');
      }
    } catch (error) {
      console.log(error);
    }
  };

  // const onSubmit = async () => {
  //   try {
  //     signIn({token: 'accessToken', id: 'userId'});
  //     await AsyncStorage.setItem('userId', 'userId');
  //     await AsyncStorage.setItem('accessToken', 'accessToken');
  //     //  setIsLoading(false);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  useEffect(() => {
    if (seconds > 0) {
      setTimeout(() => setSeconds(seconds - 1), 1000);
    } else {
      setSeconds(0);
      setTimer(true);
    }
  }, [seconds]);

  return (
    <View style={styles.container}>
      <View>
        <TouchableOpacity
          style={styles.backContainer}
          onPress={() => props.navigation.goBack()}>
          <Feather name="arrow-left" size={20} color={COLORS.BLACK} />
        </TouchableOpacity>
        <Text style={styles.heading}>
          Have you received a verification code?
        </Text>
        <Text style={styles.title}>
          We are automatically detecting a SMS sent to your mobile number:
          <Text style={{color: COLORS.BLACK}}>+91 {phoneNo} </Text>
        </Text>
        <Text style={styles.code}>Enter 6 digit code</Text>
        <View style={{}}>
          <OTPInputView
            style={styles.otpInput}
            pinCount={6}
            codeInputFieldStyle={styles.underlineStyleBase}
            codeInputHighlightStyle={styles.underlineStyleHighLighted}
            onCodeChanged={code => setOtp(code)}
            autoFocusOnLoad={false}
          />
          {timer ? (
            <TouchableOpacity>
              <Text style={styles.resendCode}>Resend Code ?</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.resendCode}>
              Resend Code in 00:
              {seconds < 10 ? `0${seconds}` : seconds}
            </Text>
          )}
        </View>
      </View>
      <ArrowBtn title="Verify" onPress={() => onSubmit()} />
    </View>
  );
}
