import {useIsFocused} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {View, Text, ScrollView} from 'react-native';

import ActivityLoader from '../../../../components/activity-loader';
import ImageLoader from '../../../../components/image-loader';
import {COLORS} from '../../../../constants/colors';
import styles from './style';
import API from '../../../../actions/api';

export default function OrderDetails(props) {
  const isVisible = useIsFocused();
  const [isLoading, setIsLoading] = useState(true);
  const [orderDetails, setOrderDetails] = useState([]);
  const [productList, setProductList] = useState([]);

  console.log(orderDetails);

  async function fetchData() {
    try {
      const data = await API.getOrderDetails(props.route.params);

      console.log(data);

      if (data.success === 'true') {
        data.extraData.order.map(item => {
          setOrderDetails(item);
        });

        setProductList(data.extraData.products);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [isVisible]);

  if (isLoading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.infoContainer}>
          <Text style={styles.orderNo}>Order ID #{orderDetails.order_no}</Text>
          <Text style={styles.orderDate}>Date : {orderDetails.date}</Text>

          <View style={styles.orderContainer}>
            <View style={styles.listConatiner}>
              <Text style={styles.listHeading}>Tracking number : </Text>
              <Text style={styles.listValue}> {orderDetails.tracking_no}</Text>
            </View>
            {orderDetails.order_status === 'Cancel' ? null : (
              <Text style={styles.status}>
                {orderDetails.order_status === 'Ready For Delivery'
                  ? 'Dispatched'
                  : orderDetails.order_status}
              </Text>
            )}
          </View>

          {orderDetails.order_status === 'Cancel' && (
            <View style={{marginVertical: 15}}>
              <View style={{flexDirection: 'row'}}>
                <View style={styles.dotContainer}>
                  <View style={styles.dot} />
                </View>
                <View style={{flex: 1}}>
                  <Text style={[styles.cancelStatus]}>Cancelled</Text>
                  <Text style={styles.reason}>
                    {orderDetails.cancel_order_reason}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.orderInfoHeading}>{orderDetails.qty} Items</Text>
          {productList.map((item, i) => (
            <View style={styles.card} key={i}>
              <ImageLoader image={item.product_image} style={styles.image} />
              <View style={{flex: 1}}>
                <Text numberOfLines={2} style={styles.text}>
                  {item.product_name} {'  '}
                  (Quantity : {item.product_qty})
                </Text>
                <Text style={styles.price}>₹{item.product_salerate}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.orderInfoHeading}>Shipping Details</Text>
          <View style={styles.orderInfoContainer}>
            <Text style={styles.orderInfo}>Name</Text>
            <Text style={styles.orderInfoValue}>
              {orderDetails.addresse_name}
            </Text>
          </View>
          <View style={styles.orderInfoContainer}>
            <Text style={styles.orderInfo}>Phone Number</Text>
            <Text style={styles.orderInfoValue}>{orderDetails.mobile}</Text>
          </View>
          <View style={styles.orderInfoContainer}>
            <View style={{flex: 1}}>
              <Text style={styles.orderInfo}>Shipping Address:</Text>
            </View>
            <View style={{flex: 1.5}}>
              <Text style={[styles.orderInfo, {color: COLORS.BLACK}]}>
                {orderDetails.address}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.orderInfoHeading}>Payment Details</Text>

          <View style={styles.orderInfoContainer}>
            <Text style={styles.orderInfo}>Payment method</Text>
            <Text style={styles.orderInfoValue}>
              {orderDetails.payment_type}
            </Text>
          </View>

          {orderDetails.payment_type !== 'Cash on Delivery' && (
            <View style={styles.orderInfoContainer}>
              <Text style={styles.orderInfo}>Payment ID</Text>
              <Text style={styles.orderInfoValue}>
                {orderDetails.payment_id}
              </Text>
            </View>
          )}

          <View style={styles.orderInfoContainer}>
            <Text style={styles.orderInfo}>Subtotal</Text>
            <Text style={styles.orderInfoValue}>₹{orderDetails.total_amt}</Text>
          </View>

          <View style={styles.orderInfoContainer}>
            <Text style={styles.orderInfo}>Coupon Discount</Text>
            <Text style={[styles.orderInfoValue, {color: COLORS.RED}]}>
              (-) {'\u20B9' + 0}
            </Text>
          </View>

          <View style={styles.orderInfoContainer}>
            <Text style={styles.orderInfo}>Total Amount</Text>
            <Text style={styles.orderInfoValue}>
              {'\u20B9'}
              {parseFloat(orderDetails.total_amt.replace(/,/g, ''))}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
