import React, {useState, useEffect} from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import styles from './style';

import {useIsFocused} from '@react-navigation/native';
import API from '../../../../action/api';
import ActivityLoader from '../../../../components/activity-loader';
import NoData from '../../../../components/no-data';

export default function ProcessingOrders(props) {
  const isVisible = useIsFocused();
  const [isLoading, setIsLoading] = useState(true);
  const [ordersList, setOrdersList] = useState([]);
  const [serviceOrdersList, setServiceOrdersList] = useState([]);

  async function fetchData() {
    try {
      const data = await API.getAllOrders();
      const serviceorder = await API.getAllServiceOrders();

      if (serviceorder.success === 'true') {
        console.log(serviceorder);
        setServiceOrdersList(serviceorder.extraData.new_orders);
        setIsLoading(false);
      }

      if (data.success === 'true') {
        setOrdersList(data.extraData.ongoing_orders);
        setIsLoading(false);
      } else {
        setIsLoading(false);
        setOrdersList([]);
        setServiceOrdersList([]);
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

  if (ordersList.length === 0 && serviceOrdersList.length === 0) {
    return <NoData title={'No Orders Found !'} />;
  }

  return (
    <ScrollView style={styles.container}>
      {ordersList ? (
        <>
          {ordersList.map((item, i) => (
            <View style={styles.card} key={i}>
              <View style={styles.orderContainer}>
                <Text style={styles.orderNo}>Order ID #{item.order_no}</Text>
              </View>

              <View style={styles.infoContainer}>
                <View style={{flex: 1}}>
                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Order Date:</Text>
                    <Text style={styles.listValue}>{item.date}</Text>
                  </View>
                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Payment Method:</Text>
                    <Text style={styles.listValue}>{item.payment_type}</Text>
                  </View>
                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Status:</Text>
                    <Text style={styles.status}>{item.order_status}</Text>
                  </View>

                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Total:</Text>
                    <Text style={styles.listValue}>
                      {'\u20B9' +
                        parseFloat(
                          item.total_amt.replace(/,/g, '') || 0,
                        ).toFixed(2)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.detailsBtn}
                  onPress={() =>
                    props.navigation.navigate('OrderDetails', item.order_id)
                  }>
                  <Text style={styles.details}>View Details {'>>'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </>
      ) : (
        <>
          {serviceOrdersList.map((item, i) => (
            <View style={styles.card} key={i}>
              <View style={styles.orderContainer}>
                <Text style={styles.orderNo}>Order ID #{item.order_no}</Text>
              </View>

              <View style={styles.infoContainer}>
                <View style={{flex: 1}}>
                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Order Date:</Text>
                    <Text style={styles.listValue}>{item.order_date}</Text>
                  </View>
                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Payment Method:</Text>
                    <Text style={styles.listValue}>{item.payment_type}</Text>
                  </View>
                  {item.order_detail.map((data, j) => (
                    <View style={styles.listConatiner} key={j}>
                      <Text style={styles.listHeading}>Service Name:</Text>
                      <Text style={styles.status}>{data.name}</Text>
                    </View>
                  ))}
                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Status:</Text>
                    <Text style={styles.status}>{item.order_status}</Text>
                  </View>

                  <View style={styles.listConatiner}>
                    <Text style={styles.listHeading}>Total:</Text>
                    <Text style={styles.listValue}>
                      {'\u20B9' +
                        parseFloat(
                          item.total_amt.replace(/,/g, '') || 0,
                        ).toFixed(2)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.detailsBtn}
                  //  onPress={() =>
                  //  props.navigation.navigate('OrderDetails', item.order_id)
                  //   }
                >
                  <Text style={styles.details}>View Details {'>>'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </>
      )}
      <View style={{marginVertical: 10}} />
    </ScrollView>
  );
}
