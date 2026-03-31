import React, {useEffect, useState} from 'react';
import {ScrollView, Text, TouchableOpacity, View} from 'react-native';
import styles from './style';

import CustomBtn from '../../../../../components/custom-btn';

import API from '../../../../../actions/api';

import ActivityLoader from '../../../../../components/activity-loader';
import ModalAlert from '../../../../../components/modal-alert';

import InputBox from '../../../../../components/input-box';

import ToastAlertMsg from '../../../../../components/toast-alert-msg';

export default function AddShippingAddress(props) {
  const [addrType, setAddrType] = useState(1);
  const [name, setName] = useState(null);
  const [mobNo, setMobNo] = useState(null);
  const [addr, setAddr] = useState(null);
  const [landmark, setLandmark] = useState(null);
  const [pinCode, setPinCode] = useState(null);
  const [city, setCity] = useState(null);
  const [state, setState] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [locationModal, setLocationModal] = useState(false);

  const [fullAddr, setFullAddr] = useState(null);
  const [location, setLocation] = useState(null);

  const type = [
    {id: 1, title: 'HOME'},
    {id: 2, title: 'WORK'},
    {id: 3, title: 'OTHER'},
  ];

  const addAddress = () => {
    try {
      if (name && name.toString().trim().length > 0) {
        if (mobNo && mobNo.toString().trim().length === 10) {
          if (addrType && addrType.toString().trim().length > 0) {
            if (addr && addr.toString().trim().length > 0) {
              if (landmark && landmark.toString().trim().length > 0) {
                if (pinCode && pinCode.toString().trim().length > 0) {
                  if (city && city.toString().trim().length > 0) {
                    if (state && state.toString().trim().length > 0) {
                      if (props.route.params && props.route.params.address_id) {
                        updateShippingAddress();
                        //  AlertMsg('Update');
                      } else {
                        addShippingAddress();
                        //AlertMsg('Add');
                      }
                    } else {
                      ToastAlertMsg('Please Enter State');
                    }
                  } else {
                    ToastAlertMsg('Please Enter City');
                  }
                } else {
                  ToastAlertMsg('Please Enter Pincode');
                }
              } else {
                ToastAlertMsg('Please Enter Landmark');
              }
            } else {
              ToastAlertMsg('Please Enter Address');
            }
          } else {
            ToastAlertMsg('Please Enter Address Type');
          }
        } else {
          ToastAlertMsg('Please Enter Valid Mobile Number');
        }
      } else {
        ToastAlertMsg('Please Enter Name');
      }
    } catch (error) {
      console.log(error);
    }
  };

  async function addShippingAddress() {
    try {
      setIsLoading(true);
      const data = await API.setAddShippingAddress(
        name,
        addr,
        city,
        state,
        pinCode,
        addrType,
        landmark,
        mobNo,
      );

      if (data.success === 'true') {
        ToastAlertMsg('Address Added Successfully');
        setIsLoading(false);
        props.navigation.goBack();
      } else {
        ToastAlertMsg('Something Went Wrong');
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function updateShippingAddress() {
    try {
      setIsLoading(true);
      const data = await API.setUpdateShippingAddress(
        name,
        addr,
        city,
        state,
        pinCode,
        addrType,
        landmark,
        mobNo,
        props.route.params.address_id,
      );
      //console.log(data);

      if (data.success === 'true') {
        ToastAlertMsg('Address Updates Successfully');
        setIsLoading(false);
        props.navigation.goBack();
      } else {
        ToastAlertMsg(data.extraData.status);
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (props.route.params) {
      //  setIsUpdate(true);
      setName(props.route.params.name);
      setAddr(props.route.params.address);
      setCity(props.route.params.city);
      setState(props.route.params.state);
      setPinCode(props.route.params.pin);
      setAddrType(props.route.params.address_type);
      setLandmark(props.route.params.landmark);
      setMobNo(props.route.params.mobile);
    } else {
      //  setLocationModal(true);
    }
  }, []);

  // const setCurrentLocationData = () => {
  //   // console.log(currentLocation.formatted_address);
  //   setFullAddr(currentLocation.formatted_address);
  //   const location = currentLocation.address_components;
  //   for (let i = 0; i < location?.length; i++) {
  //     const types = location[i].types;

  //     if (types.includes('sublocality_level_1')) {
  //       setLandmark(location[i].long_name);
  //     }
  //     if (types.includes('sublocality_level_2')) {
  //       setLocation(location[i].long_name);
  //     }
  //     if (types.includes('postal_code')) {
  //       setPinCode(location[i].long_name);
  //     }
  //     if (types.includes('administrative_area_level_1')) {
  //       setState(location[i].long_name);
  //     }
  //     if (types.includes('administrative_area_level_3')) {
  //       setCity(location[i].long_name);
  //     }
  //   }
  //   setLocationModal(!locationModal);
  // };

  console.log(location);

  return (
    <>
      {isLoading && <ActivityLoader isLoading={isLoading} />}
      <ScrollView style={styles.container}>
        {fullAddr && (
          <View style={styles.inputContainer}>
            <Text style={styles.fullAddr}>{fullAddr}</Text>
          </View>
        )}
        <View style={styles.inputContainer}>
          <Text style={styles.heading}>Contact Info</Text>
          <InputBox
            placeholder="Full Name"
            defaultValue={name}
            onChangeText={text => setName(text)}
          />
          <InputBox
            placeholder="Phone Number (+91)"
            defaultValue={mobNo}
            onChangeText={text => setMobNo(text)}
            keyboardType={'phone-pad'}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.heading}>Address Info</Text>
          <InputBox
            placeholder="Flat No/Building Name"
            defaultValue={addr}
            onChangeText={text => setAddr(text)}
          />

          <InputBox
            placeholder="Locality/Area/Street"
            defaultValue={landmark}
            onChangeText={text => setLandmark(text)}
          />
          <InputBox
            placeholder="Pin Code"
            defaultValue={pinCode}
            onChangeText={text => setPinCode(text)}
          />
          <InputBox
            placeholder="City"
            defaultValue={city}
            onChangeText={text => setCity(text)}
          />

          <InputBox
            placeholder="State"
            defaultValue={state}
            onChangeText={text => setState(text)}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.heading}>Type of Address</Text>
          <View style={styles.borderBtnContainer}>
            {type.map((item, i) => {
              return addrType === item.id ? (
                <TouchableOpacity
                  key={i}
                  style={styles.borderBtn}
                  onPress={() => setAddrType(item.id)}>
                  <Text style={styles.borderBtnTxt}>{item.title}</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  key={i}
                  style={styles.inactiveBorderBtn}
                  onPress={() => setAddrType(item.id)}>
                  <Text style={styles.inactiveBorderBtnTxt}>{item.title}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={{padding: 15}}>
          <CustomBtn
            title={props.route.params ? 'Update Address' : 'Save Address'}
            onPress={() => addAddress()}
          />
        </View>

        <ModalAlert
          isVisible={locationModal}
          onSkip={() => setLocationModal(false)}
          btnTxt="Close"
          redBtnTxt="Allow"
          txt="Allow app to access this device location?"
          heading="Alow Location Access"
          // onConfirm={() => setCurrentLocationData()}
        />
      </ScrollView>
    </>
  );
}
