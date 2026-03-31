import React, {useContext, useEffect, useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Animated} from 'react-native';

import styles from './style';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COLORS} from '../../../../constants/colors';
import ActivityLoader from '../../../../components/activity-loader';
import API from '../../../../actions/api';

import {AuthContext} from '../../../../../auth-context';
import ProductImagesCarousel from '../../../../components/product-images-carousel';
import ToastAlertMsg from '../../../../components/toast-alert-msg';
import SimilarProductCard from '../../../../components/similar-product-card';

export default function ProductDetails(props) {
  const {catId, subCatId, productId} = props.route.params;

  // const productId = props.route.params;
  console.log('Product Id', catId, subCatId, productId);

  const {navigation} = props;

  const [isLoading, setIsLoading] = useState(true);
  const [productDetails, setProductDetails] = useState([]);
  const [similatProducts, setSimilarProducts] = useState([]);
  const [isBtnLoading, setIsBtnLoading] = useState(false);
  const [qty, setQty] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [showFloating, setShowFloating] = useState(false);

  const translateY = useState(new Animated.Value(100))[0];

  const {updateCartCount} = useContext(AuthContext).authContext;
  const [editId, setEditId] = useState(null);

  async function updateCart() {
    try {
      const cart = await API.getCartList();
      if (cart.success === 'true') {
        const count = cart.extraData.cart.length;
        setCartCount(count);
        updateCartCount({cartCount: count});

        if (count > 0) {
          setShowFloating(true);

          Animated.timing(translateY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteItemFromCart(edit_id) {
    if (!edit_id) {
      console.log('No edit ID provided!');
      return;
    }

    try {
      console.log(`Deleting item with ID: ${edit_id}`);
      const data = await API.setDeleteItemInCart(edit_id);

      if (data.success === 'true') {
        ToastAlertMsg('Item removed from cart!');
        updateCart();
      } else {
        ToastAlertMsg('Something went wrong!');
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function addToCart() {
    try {
      setIsBtnLoading(true);
      const data = await API.setAddToCart(
        productId,
        qty,
        productDetails.salerate,
        productDetails.name,
      );

      if (data.success === 'true') {
        setIsBtnLoading(false);
        setEditId(data.extraData.edit_id);
        updateCart();
      } else {
        setIsBtnLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchData() {
    try {
      const data = await API.getProductDetails(productId);
      const similar_products = await API.getProductListByCatSubcatId(
        catId,
        subCatId,
      );
      console.log('Simlar Product =======>>>>>', similar_products);
      if (data.success === 'true') {
        setProductDetails(data.extraData.productdetail);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }

      if (similar_products.success === 'true') {
        setSimilarProducts(similar_products.extraData.items);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function addToCartSimilarProducts(productId, qty, salerate, name) {
    try {
      //setIsLoading(true);
      const data = await API.setAddToCart(productId, qty, salerate, name);

      if (data.success === 'true') {
        updateCart();
        // ToastAlertMsg('Product Added To Cart');
        setIsLoading(false);
      } else {
        ToastAlertMsg('Something Went Wrong');
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const calculateDiscount = (saleRate, mrp) => {
    if (!mrp || mrp === 0) return 0;
    const discount = ((mrp - saleRate) / mrp) * 100;
    return Math.round(parseFloat(discount.toFixed(2)));
  };

  useEffect(() => {
    fetchData();
    updateCart();
  }, []);

  if (isLoading) {
    return <ActivityLoader />;
  }

  return (
    <>
      {isBtnLoading && <ActivityLoader isLoading={isBtnLoading} />}
      <ScrollView style={styles.container}>
        <View>
          <ProductImagesCarousel
            banner={productDetails.images.map((option, id) => ({
              image: option,
              id: id,
            }))}
          />
          <View style={{padding: 15}}>
            <Text style={styles.productName}>{productDetails.name}</Text>

            <Text style={styles.weight}>{productDetails.weight}</Text>

            <View style={styles.row}>
              <Text style={styles.price}>
                ₹ {productDetails.salerate}
                {'  '}
              </Text>
              <Text style={styles.mrp}>₹{productDetails.mrp}</Text>
              <Text style={styles.discount}>
                {calculateDiscount(productDetails.salerate, productDetails.mrp)}
                % OFF
              </Text>
            </View>

            <Text style={styles.about}>{productDetails.about}</Text>

            <Text style={styles.heading}>Quantity</Text>
            <View style={styles.toggleBtnContainer}>
              <TouchableOpacity
                style={styles.toggleBtn}
                onPress={() => qty > 1 && setQty(qty - 1)}>
                <Ionicons
                  color={COLORS.WHITE}
                  name="remove-outline"
                  size={20}
                />
              </TouchableOpacity>
              <Text style={styles.qty}>{qty}</Text>
              <TouchableOpacity
                style={styles.toggleBtn}
                onPress={() => qty < 10 && setQty(qty + 1)}>
                <Ionicons color={COLORS.WHITE} name="add-outline" size={20} />
              </TouchableOpacity>
            </View>
            <Text style={styles.heading}>Description</Text>
            <Text style={styles.desc}>
              {productDetails.product_description}
            </Text>
            <Text style={styles.heading}>Nutritional Facts</Text>
            <Text style={styles.desc}>{productDetails.nutritional_facts}</Text>
          </View>
        </View>

        <View style={{paddingLeft: 15, backgroundColor: COLORS.LIGHT_BG}}>
          <Text style={styles.heading2}>Similar Products</Text>
          <View style={styles.flexWrap}>
            {similatProducts.map((data, i) => (
              <SimilarProductCard
                key={i}
                item={data}
                addToCart={() =>
                  addToCartSimilarProducts(
                    data.product_id,
                    '1',
                    data.salerate,
                    data.name,
                  )
                }
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.btn} onPress={addToCart}>
          <Ionicons name={'cart-outline'} size={20} color={COLORS.WHITE} />
          <Text style={styles.btnTxt}>ADD TO CART</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
