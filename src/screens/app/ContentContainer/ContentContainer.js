import {StyleSheet, Text, Dimensions, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import ImageCarousel from '../../../components/image-carousel';

import {COLORS} from '../../../constants/colors';
import {FONT_FAMILY} from '../../../constants/font-family';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import API from '../../../actions/api';
import {AuthContext} from '../../../../auth-context';
import ToastAlertMsg from '../../../components/toast-alert-msg';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import CategoryCard from '../../../components/category-card';
import ActivityLoader from '../../../components/activity-loader';
import SimilarProductCard from '../../../components/similar-product-card';
const {width} = Dimensions.get('window');

export default function ContentContainer(props) {
  const navigation = useNavigation();
  const isVisible = useIsFocused();
  const {updateUserProfile, signOut, updateCartCount} =
    React.useContext(AuthContext).authContext;
  const [cartCount, setCartCount] = useState(0);

  const emptyArray = Array.from({length: 8}, (_, index) => index);
  const [isLoading, setIsLoading] = useState(true);
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);
  const [category, setCategory] = useState([]);
  const [mainCategory, setMainCategory] = useState([]);
  const [banner, setBanner] = useState([]);
  const [subcategories, setSubcategories] = useState({}); // Store subcategories per main_category
  const [saverProduct, setSaverProducts] = useState([]);

  async function fetchData() {
    setIsCategoryLoading(true);
    try {
      const main_cat = await API.getMainCategories();
      const cat = await API.getCategories();
      const bannerData = await API.getBannerImages();
      const profile = await API.getUserProfile();
      const products = await API.getItemsList();

      if (profile.success === 'true') {
        updateUserProfile({userProfile: profile.extraData.profile});
      } else {
        signOut({});
      }

      if (bannerData.success === 'true') {
        setBanner(bannerData.extraData.banner);
      }

      if (main_cat.success === 'true') {
        setMainCategory(main_cat.extraData.main_category);
        fetchAllSubcategories(main_cat.extraData.main_category); // Fetch all subcategories at once
      }

      if (cat.success === 'true') {
        setCategory(cat.extraData.category);
      } else {
        ToastAlertMsg('Something Went Wrong');
      }

      if (products.success === 'true') {
        const supersaverItems = products.extraData.items.filter(
          x => x.supersaver === '1',
        );
        setSaverProducts(supersaverItems);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
      setIsCategoryLoading(false);
    }
  }

  async function fetchAllSubcategories(mainCategories) {
    let subcategoriesData = {};

    for (const category of mainCategories) {
      try {
        const response = await API.getCategoryByMainCategoriesId(category.id);
        if (response.success === 'true') {
          subcategoriesData[category.id] = response.extraData.category; // Store subcategories by main_category ID
        } else {
          subcategoriesData[category.id] = []; // No subcategories found
        }
      } catch (error) {
        console.log(error);
        subcategoriesData[category.id] = [];
      }
    }

    setSubcategories(subcategoriesData);
  }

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

  useEffect(() => {
    fetchData();
  }, [isVisible]);

  return (
    <View style={styles.container}>
      {isLoading && <ActivityLoader isLoading={isLoading} />}
      {isLoading ? (
        <View style={styles.bannerContainer}>
          <SkeletonPlaceholder
            borderRadius={10}
            backgroundColor={COLORS.LIGHT_PURPLE}
            highlightColor={'#F9F8F8'}>
            <View style={styles.bannerSkeleton} />
            <View style={styles.dotSkeleton} />
          </SkeletonPlaceholder>
        </View>
      ) : (
        banner.length > 0 && <ImageCarousel banner={banner} />
      )}
      <View>
        {isCategoryLoading ? (
          <View style={styles.skeltoncatContainer}>
            {emptyArray.map((_, i) => (
              <View style={styles.catSkeleton} key={i}>
                <SkeletonPlaceholder
                  borderRadius={4}
                  backgroundColor={COLORS.LIGHT_PURPLE}
                  highlightColor={'#F9F8F8'}>
                  <View style={{alignItems: 'center'}}>
                    <View style={{height: 65, width: 60, borderRadius: 5}} />
                    <View style={styles.titleSkeleton} />
                  </View>
                </SkeletonPlaceholder>
              </View>
            ))}
          </View>
        ) : (
          mainCategory.map((data, i) => (
            <View key={i}>
              <Text style={styles.heading}>
                {data.main_category_name.trim()}
              </Text>
              {subcategories[data.id]?.length > 0 ? (
                <CategoryCard data={subcategories[data.id]} />
              ) : null}
            </View>
          ))
        )}
      </View>

      <View style={{marginVertical: 10}}>
        {isLoading ? (
          <View style={styles.bannerContainer}>
            <SkeletonPlaceholder
              borderRadius={10}
              backgroundColor={COLORS.LIGHT_PURPLE}
              highlightColor={'#F9F8F8'}>
              <View style={styles.bannerSkeleton} />
              <View style={styles.dotSkeleton} />
            </SkeletonPlaceholder>
          </View>
        ) : (
          banner.length > 0 && <ImageCarousel banner={banner} />
        )}
      </View>

      <Text style={styles.heading}>Super Saver Products</Text>

      {isLoading ? (
        <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
          {saverProduct.map((_, i) => (
            <SkeletonPlaceholder
              key={i}
              borderRadius={4}
              backgroundColor={COLORS.LIGHT_PURPLE}
              highlightColor={'#F9F8F8'}>
              <View style={styles.skeletncard}>
                <View style={styles.skeletnimgContainer}></View>
                <View style={styles.skeletnaddBtn}></View>
                <View style={{padding: 7.5}}>
                  <View style={styles.nameSkeleton} />
                  <View style={styles.nameSkeleton} />
                  <View style={styles.nameSkeleton} />
                  <View style={styles.nameSkeleton} />
                </View>
              </View>
            </SkeletonPlaceholder>
          ))}
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}>
          {saverProduct.map((item, i) => (
            <SimilarProductCard
              item={item}
              key={i}
              addToCart={() =>
                addToCartSimilarProducts(
                  item.product_id,
                  '1',
                  item.salerate,
                  item.name,
                )
              }
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 14,
    color: COLORS.PRIMARY,
    fontFamily: FONT_FAMILY.primarySemiBold,
    marginBottom: 10,
  },
  bannerSkeleton: {
    width: width - 60,
    height: 150,
  },
  dotSkeleton: {
    width: 30,
    height: 8,
    borderRadius: 5,
    marginTop: 10,
    alignSelf: 'center',
  },
  bannerContainer: {
    paddingVertical: 10,
    backgroundColor: COLORS.WHITE,
    marginBottom: 10,
  },
  catSkeleton: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 10,
  },
  titleSkeleton: {
    height: 20,
    width: 75,
    borderRadius: 5,
    marginTop: 10,
  },
  skeltoncatContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  nameSkeleton: {
    height: 20,
    width: 100,
    borderRadius: 5,
    marginBottom: 10,
  },
  infoSkeleton: {
    height: 20,
    width: 175,
    borderRadius: 5,
    marginBottom: 10,
  },
  nameContainer: {
    height: 100,
    width: 150,
  },
  skeletncard: {
    width: width / 2 - 52,
    // height: width / 1.55,
    margin: 5,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    // borderWidth: 0.5,
    // borderColor: COLORS.EXTRALIGHT_GREY,
  },
  skeletnimgContainer: {
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#E5f3f3',
    marginBottom: 8,
    // padding: 6,
  },
  skeletnaddBtn: {
    // padding: 7.5,
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
    // borderBottomLeftRadius: 5,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: -25,
    width: 65,
    height: 30,
    alignSelf: 'flex-end',
    marginRight: 1.5,
  },
});
