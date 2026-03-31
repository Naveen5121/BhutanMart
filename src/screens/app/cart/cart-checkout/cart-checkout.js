import React, {useEffect, useContext, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import styles from './style';
import Icon from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../../../constants/colors';

import ActivityLoader from '../../../../components/activity-loader';

import {AuthContext} from '../../../../../auth-context';
import API from '../../../../actions/api';
import {PAYMENT} from '../../../../components/razorpay-payment';
import ToastAlertMsg from '../../../../components/toast-alert-msg';

export default function CartCheckout(props) {
  const {addr, cartTotal, cartSaving, setdate, settime} = props.route.params;
  console.log(setdate, settime);
  const combinedDateTime = setdate && settime ? `${setdate} ${settime}` : null;

  const totalCartAmount = parseFloat(cartTotal.replace(/,/g, ''));
  const totalcartSaving = parseFloat(cartSaving.replace(/,/g, ''));

  const [isLoading, setIsLoading] = useState(false);
  const [paymentType, setPaymentType] = useState(1);
  const [userProfile, setUserProfile] = useState(null);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const {updateCartCount} = useContext(AuthContext).authContext;
  const options = [
    {
      key: 1,
      text: 'Cash on Delivery',
      icon: 'cash-outline',
      subtext: 'Pay On Delivery',
    },
    {
      key: 2,
      text: 'Online Payment',
      icon: 'card-outline',
      subtext: 'UPI, Card, Net Banking',
    },
  ];

  async function PlaceOrder(paymentType, paymentId) {
    console.log(paymentType, paymentId);
    try {
      setIsLoading(true);

      const data = await API.setPlaceOrder(
        paymentId,
        addr.address_id,
        paymentType,
        combinedDateTime,
      );

      if (data.success === 'true') {
        setIsLoading(false);
        ToastAlertMsg('Order Placed Successfully');

        updateCartCount({cartCount: 0});
        props.navigation.navigate('OrderSuccess');
      } else {
        setIsLoading(false);
        ToastAlertMsg('Something Went Wrong');
      }
    } catch (error) {
      console.log(error);
    }
  }

  const OnlinePayment = async () => {
    try {
      const razorpay = await PAYMENT.RazorpayPayment(
        userProfile,
        parseFloat(cartTotal.replace(/,/g, '')).toString(),
      );

      if (razorpay?.razorpay_payment_id) {
        PlaceOrder('Online', razorpay.razorpay_payment_id);
      } else {
        ToastAlertMsg('Payment Failed');
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  async function fetchData() {
    try {
      const data = await API.getUserProfile();

      if (data.success === 'true') {
        setUserProfile(data.extraData.profile);
        setIsDataLoading(false);
      } else {
        AlertMsg('Something went Wrong..');
        setIsDataLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  if (isDataLoading) {
    return <ActivityLoader />;
  }
  return (
    <>
      <View style={styles.container}>
        <ScrollView>
          <View style={styles.checkoutContainer}>
            <View style={styles.headingContainer}>
              <Text style={styles.heading}>Shipping Address</Text>
              <TouchableOpacity>
                <Icon name="edit" size={16} color={COLORS.PRIMARY} />
              </TouchableOpacity>
            </View>
            <Text style={styles.address}>
              {addr.address +
                ', ' +
                addr.landmark +
                ', ' +
                addr.city +
                ', ' +
                addr.state +
                ' - ' +
                addr.pin}
            </Text>
          </View>
          <View style={[styles.checkoutContainer, {borderBottomWidth: 0}]}>
            <View style={styles.headingContainer}>
              <Text style={styles.heading}>Payment</Text>
            </View>

            {options.map((item, i) => (
              <TouchableOpacity
                style={styles.methodContainer}
                key={i}
                onPress={() => setPaymentType(item.key)}>
                <View style={{width: 55}}>
                  <Ionicons name={item.icon} size={30} color={COLORS.PRIMARY} />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.paymentType}>{item.text}</Text>
                  <Text style={styles.onlinePayment}>{item.subtext}</Text>
                </View>
                {paymentType === item.key ? (
                  <View style={styles.selectedCircle}>
                    <Ionicons name="checkmark" size={14} color={COLORS.WHITE} />
                  </View>
                ) : (
                  <View style={styles.circle} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
        <View style={styles.amountContainer}>
          <View style={styles.amountRowContainer}>
            <Text style={styles.amountTitle}>Total MRP:</Text>
            <Text style={styles.amount}>
              {(totalCartAmount + totalcartSaving)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              .00
            </Text>
          </View>
          <View style={styles.amountRowContainer}>
            <Text style={styles.amountTitle}>Discount:</Text>
            <Text style={styles.amount}>(-) {'\u20B9' + cartSaving}</Text>
          </View>
          <View style={styles.amountRowContainer}>
            <Text style={styles.amountTitle}>Shipping Charges:</Text>
            <Text style={styles.amount}>FREE</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.amountRowContainer}>
            <Text style={styles.summaryTxt}>Total:</Text>
            <Text style={styles.summaryAmount}>{'\u20B9' + cartTotal}</Text>
          </View>
        </View>
      </View>
      <View style={styles.bottomBtnContainer}>
        <View>
          <Text style={styles.summaryTxt}>Total:</Text>
          <Text style={styles.summaryAmount}>
            {'\u20B9' + totalCartAmount.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.btnContainer}
          // onPress={() => PlaceOrder('Cash on Delivery', '0')}
          onPress={() =>
            paymentType === 1
              ? PlaceOrder('Cash on Delivery', '0')
              : OnlinePayment()
          }
          //  onPress={() => OnlinePayment()}
        >
          {isLoading ? (
            <ActivityIndicator color={COLORS.WHITE} size={20} />
          ) : (
            <Text style={styles.btnTxt}>Checkout</Text>
          )}
        </TouchableOpacity>
      </View>
    </>
  );
}
