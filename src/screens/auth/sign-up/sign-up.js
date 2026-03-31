import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  StatusBar,
  ScrollView,
} from 'react-native';
import styles from './style';
import GradientBtn from '../../../components/gradient-btn';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthContext} from '../../../../auth-context';
import {ICONS} from '../../../constants/icons';
import IconInput from '../../../components/icon-input';
import {IMAGES} from '../../../constants/images';
import CustomBtn from '../../../components/custom-btn';
import API from '../../../actions/api';

import ActivityLoader from '../../../components/activity-loader';
import ToastAlertMsg from '../../../components/toast-alert-msg';
import InputBox from '../../../components/input-box';

export default function SignUp(props) {
  const {signIn} = React.useContext(AuthContext).authContext;

  const {phoneNumber, accessToken, userId} = props.route.params;

  const [phoneNo, setPhoneNo] = useState(phoneNumber ? phoneNumber : null);

  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState(null);
  const [emailId, setEmailId] = useState(null);

  const onValidateData = async () => {
    try {
      let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
      if (name && name.toString().trim().length > 0) {
        if (reg.test(emailId) === true) {
          onRegisteredByOtp();
        } else {
          ToastAlertMsg('Please Enter Valid Email Id.');
        }
      } else {
        ToastAlertMsg('Please Enter Your Name.');
      }
    } catch (error) {
      alert(error);
    }
  };

  const onRegisteredByOtp = async () => {
    try {
      setIsLoading(true);

      const data = await API.setRegistrationData(name, emailId);
      console.log(data);

      if (data.success === 'true') {
        await AsyncStorage.setItem('userId', userId);
        signIn({token: accessToken, id: userId});
        setIsLoading(false);
        ToastAlertMsg(data.extraData);
      } else {
        ToastAlertMsg('Something Went Wrong..');
        setIsLoading(false);
      }
    } catch (error) {
      alert(error);
    }
  };
  return (
    <>
      <StatusBar
        translucent={true}
        backgroundColor={'transparent'}
        barStyle="dark-content"
      />
      <View style={styles.container}>
        <View style={{flex: 1}}>
          {/*   <TouchableOpacity style={{marginVertical: 15}}>
            <Ionicons name="close" color={COLORS.BLACK} size={28} />
          </TouchableOpacity> */}
          <Image source={ICONS.BOY} style={styles.logo} />

          <Text style={styles.heading}>Sign Up</Text>
          <Text style={styles.title}>
            Enter your details below to create your account.
          </Text>
          <InputBox
            placeholder="Name"
            icon="user"
            defaultValue={name}
            onChangeText={text => setName(text)}
          />
          <InputBox
            placeholder="Phone Number"
            icon="smartphone"
            keyboardType="number-pad"
            onChangeText={text => setPhoneNo(text)}
            editable={props.route.params ? false : true}
            defaultValue={phoneNo}
          />
          <InputBox
            placeholder="Email ID"
            icon="mail"
            keyboardType="email-address"
            onChangeText={text => setEmailId(text)}
            defaultValue={emailId}
          />
          <CustomBtn
            title="Verify"
            isLoading={isLoading}
            onPress={() => onValidateData()}
            marginVertical={20}
            //  onPress={() => props.navigation.navigate('HomeScreen')}
            // disabled={otp?.length !== 4}
          />
        </View>

        {/* <View style={styles.orContainer}>
          <View style={styles.line} />
          <Text style={styles.or}>Or sign in with</Text>
          <View style={styles.line} />
        </View>

        <View>
          <TouchableOpacity style={styles.socialBtn}>
            <Image source={ICONS.GOOGLE} style={styles.socialBtnicon} />
            <Text style={styles.socialBtntxt}>Sign Up with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <Image source={ICONS.APPLE} style={styles.socialBtnicon} />
            <Text style={styles.socialBtntxt}>Sign Up with Apple</Text>
          </TouchableOpacity>
        </View>  */}

        <View style={styles.flexRow}>
          <Text style={styles.signUp}>Already have an account? </Text>
          <TouchableOpacity onPress={() => props.navigation.navigate('SignIn')}>
            <Text style={styles.joinUs}> Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}
