import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
  TextInput,
} from 'react-native';

import styles from './style';
import {COLORS} from '../../../constants/colors';
import Feather from 'react-native-vector-icons/Feather';
import {AuthContext} from '../../../../auth-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import CustomBtn from '../../../components/custom-btn';
import API from '../../../actions/api';
import ToastAlertMsg from '../../../components/toast-alert-msg';

export default function OtpVerification(props) {
  const {signIn} = React.useContext(AuthContext).authContext;
  const phoneNo = props.route.params;
  const [otp, setOtp] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(false);
  const [seconds, setSeconds] = useState(30);

  const onSubmit = async () => {
    try {
      if (otp) {
        setIsLoading(true);
        const data = await API.getOtpData(otp, phoneNo);
        console.log(data);

        if (data.success === 'true' && data.user_status === '1') {
          await AsyncStorage.setItem('userId', data.user_id);
          await AsyncStorage.setItem('accessToken', data.token);

          signIn({token: data.token, id: data.user_id});
          setIsLoading(false);
        } else if (data.success === 'true' && data.user_status === '0') {
          setIsLoading(false);

          await AsyncStorage.setItem('accessToken', data.token);
          props.navigation.navigate('SignUp', {
            phoneNumber: phoneNo,
            accessToken: data.token,
            userId: data.user_id,
          });
        } else {
          ToastAlertMsg('Invalid OTP, Please insert again.');
          setIsLoading(false);
        }
      } else {
        ToastAlertMsg('Please Enter OTP');
        setIsLoading(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  const resendOtp = async () => {
    try {
      const data = await API.setLoginData(phoneNo);

      if (data.success) {
        ToastAlertMsg('New OTP has been sent successfully.');
        setTimer(false);
        setSeconds(30);
      } else {
        ToastAlertMsg('Something went wrong ..!');
      }
    } catch (error) {
      alert(error);
    }
  };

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
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            We are automatically detecting a SMS sent to your mobile number :
            <Text style={{color: COLORS.BLACK}}>+91 {phoneNo}</Text>
          </Text>
          <TouchableOpacity onPress={() => props.navigation.goBack()}>
            <Feather name="edit" size={16} color={COLORS.SECONDARY} />
          </TouchableOpacity>
        </View>
        <Text style={styles.code}>Enter 4 digit code</Text>
        <View style={{}}>
          <TextInput
            value={otp || ''}
            onChangeText={code => setOtp(code.replace(/[^0-9]/g, ''))}
            keyboardType="number-pad"
            maxLength={4}
            style={styles.singleOtpInput}
            placeholder="----"
            placeholderTextColor={COLORS.LIGHT_GREY2}
            textAlign="center"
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
      <CustomBtn
        title="Verify"
        isLoading={isLoading}
        onPress={() => onSubmit()}
        //  onPress={() => props.navigation.navigate('HomeScreen')}
        disabled={otp?.length !== 4}
      />
    </View>
  );
}
