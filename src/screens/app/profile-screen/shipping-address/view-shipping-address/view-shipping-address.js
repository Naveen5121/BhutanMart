import React, {useEffect, useState} from 'react';
import {View, Text, Image, ScrollView, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import {Checkbox} from 'react-native-paper';
import styles from './style';
import {COLORS} from '../../../../../constants/colors';
import ActivityLoader from '../../../../../components/activity-loader';

import API from '../../../../../actions/api';
import {useIsFocused} from '@react-navigation/native';
import NoData from '../../../../../components/no-data';
import ToastAlertMsg from '../../../../../components/toast-alert-msg';

export default function ViewShippingAddress(props) {
  const isVisible = useIsFocused();
  console.log(props.route.params.setdate);

  const [isLoading, setIsLoading] = useState(true);
  const [addrList, setAddrList] = useState([]);

  const [addrId, setAddrId] = useState(null);
  const [addr, setAddr] = useState([]);

  async function fetchData() {
    const data = await API.getShippingAddress();
    //console.log(data.extraData.address);

    if (data.success === 'true') {
      data.extraData.address.map(item => {
        if (item.default_address === '1') {
          setAddr(item);
          setAddrId(item.address_id);
        }
      });

      setAddrList(data.extraData.address);
      setIsLoading(false);
    } else {
      ToastAlertMsg('No Data');
      setIsLoading(false);
    }
  }

  async function defaultShippingAddress(address_id) {
    setIsLoading(true);
    const data = await API.setDefaultShippingAddress(address_id);

    if (data.success === 'true') {
      fetchData();
    } else {
      ToastAlertMsg('Something Went Wrong');
    }
  }

  async function deleteShippingAddress(address_id) {
    setIsLoading(true);
    const data = await API.setDeleteShippingAddress(address_id);

    if (data.success === 'true') {
      ToastAlertMsg('Address Deleted Successfully');
      fetchData();
    } else {
      ToastAlertMsg('Something Went Wrong');
    }
  }

  useEffect(() => {
    fetchData();
  }, [isVisible]);

  return (
    <>
      {isLoading && <ActivityLoader isLoading={isLoading} />}
      <View style={styles.container}>
        {addrList.length <= 0 ? (
          <NoData title={'No Addresses Saved !'} />
        ) : (
          <ScrollView>
            {addrList.map((item, i) => (
              <View style={styles.addressContainer} key={i}>
                <View style={styles.headingContainer}>
                  <Text style={styles.heading}>{item.name}</Text>
                  <TouchableOpacity
                    onPress={() =>
                      props.navigation.navigate('AddShippingAddress', {
                        name: item.name,
                        address: item.address,
                        city: item.city,
                        state: item.state,
                        pin: item.pin,
                        address_type: parseInt(item.address_type),
                        landmark: item.landmark,
                        mobile: item.mobile,
                        address_id: item.address_id,
                      })
                    }>
                    <Icon name="edit" size={16} color={COLORS.PRIMARY} />
                  </TouchableOpacity>
                  <View style={{marginHorizontal: 5}} />
                  <TouchableOpacity
                    onPress={() => deleteShippingAddress(item.address_id)}>
                    <Icon name="trash-2" size={16} color={COLORS.PRIMARY} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.phoneNo}>+91 {item.mobile}</Text>
                <Text style={styles.address}>
                  {item.address +
                    ', ' +
                    item.landmark +
                    ', ' +
                    item.city +
                    ', ' +
                    item.state +
                    ' - ' +
                    item.pin}
                </Text>
                <View style={styles.checkBoxContainer}>
                  <Checkbox
                    status={
                      parseInt(item.default_address) === 0
                        ? 'unchecked'
                        : 'checked'
                    }
                    color={COLORS.PRIMARY}
                    onPress={() => defaultShippingAddress(item.address_id)}
                  />
                  <Text style={styles.checkBoxTitle}>
                    Set as default address
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
        <View style={styles.addBtnContainer}>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => props.navigation.navigate('AddShippingAddress')}>
            <Icon name="plus" size={24} color={COLORS.WHITE} />
            <Text style={styles.adrtxt}>Add Address</Text>
          </TouchableOpacity>
        </View>
      </View>

      {props.route.params &&
        props.route.params.cartSaving &&
        props.route.params.cartTotal && (
          <View style={styles.bottomContainer}>
            <View>
              <Text style={styles.price}>₹{props.route.params.cartTotal}</Text>
              <Text style={styles.save}>
                {'save ₹' + props.route.params.cartSaving}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.btn}
              onPress={() =>
                addrId === null
                  ? AlertMsg('Please Add Address')
                  : props.navigation.navigate('CartCheckout', {
                      addr,
                      cartTotal: props.route.params.cartTotal,
                      cartSaving: props.route.params.cartSaving,
                      setdate: props.route.params.setdate || null,
                      settime: props.route.params.settime || null,
                    })
              }>
              <Text style={styles.btnTxt}>CHECKOUT</Text>
            </TouchableOpacity>
          </View>
        )}

      {props.route.params &&
        props.route.params.serviceId &&
        props.route.params.serviceCharge && (
          <TouchableOpacity
            style={styles.bottomNextBtn}
            onPress={() =>
              addrId === null
                ? ToastAlertMsg('Please Add Address')
                : props.navigation.navigate('ServiceBookingDetails', {
                    addr,
                    serviceId: props.route.params.serviceId,
                    serviceCharge: props.route.params.serviceCharge,
                    serviceType: props.route.params.serviceType,
                  })
            }>
            <Text style={styles.nextBtnTxt}>PROCEED TO NEXT</Text>
          </TouchableOpacity>
        )}
    </>
  );
}
