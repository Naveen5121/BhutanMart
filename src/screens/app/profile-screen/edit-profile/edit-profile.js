import {View, Text, StatusBar, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';

import ActivityLoader from '../../../../components/activity-loader';

import styles from './styles';

import API from '../../../../actions/api';

import CustomBtn from '../../../../components/custom-btn';
import IconInput from '../../../../components/icon-input';
import ToastAlertMsg from '../../../../components/toast-alert-msg';

export default function EditProfile(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState(props.route.params.name);
  const [email, setEmail] = useState(props.route.params.email);
  const [phoneNo] = useState(props.route.params.phone);

  const onValidate = async () => {
    try {
      let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
      if (name && name.toString().trim().length > 0) {
        if (reg.test(email) === true) {
          if (phoneNo && phoneNo.toString().trim().length === 10) {
            onSubmit();
          } else {
            ToastAlertMsg('Please Enter Phone Number.');
          }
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

  const onSubmit = async () => {
    try {
      setIsLoading(true);

      const data = await API.setUserProfile(name, email);

      console.log(data);

      if (data.success === 'true') {
        setIsLoading(false);
        ToastAlertMsg('Profile Updated Successfylly...');
        props.navigation.goBack();
      } else {
        setIsLoading(false);
        ToastAlertMsg('Something Went Wrong..');
      }
    } catch (error) {
      alert(error);
    }
  };

  return (
    <View style={styles.container}>
      {isLoading && <ActivityLoader isLoading={isLoading} />}
      <View style={{marginVertical: 10}}>
        <IconInput
          placeholder="Name"
          icon={'user'}
          keyboardType="default"
          defaultValue={name}
          onChangeText={text => setName(text)}
        />

        <IconInput
          label="Contact"
          icon={'phone'}
          placeholder="Phone Number"
          keyboardType="number-pad"
          defaultValue={phoneNo}
          editable={false}
        />

        <IconInput
          label="Email ID"
          icon="mail"
          keyboardType="email-address"
          defaultValue={email}
          onChangeText={text => setEmail(text)}
        />
      </View>

      <CustomBtn
        marginVertical={20}
        title="Submit Changes"
        onPress={() => onValidate()}
      />
    </View>
  );
}
