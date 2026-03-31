import {View, TouchableOpacity, Image, Text} from 'react-native';
import React, {useState, useEffect} from 'react';
import styles from './style';
import API from '../../../../actions/api';
import ToastAlertMsg from '../../../../components/toast-alert-msg';
import {useIsFocused} from '@react-navigation/native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import CategoryCard from '../../../../components/category-card';
import {COLORS} from '../../../../constants/colors';
import SubCategoryCard from '../../../../components/sub-category-card';

export default function SubCategories(props) {
  const {catId, catName} = props.route.params;

  console.log('catId ' + catId, 'catName ' + catName);
  const emptyArray = Array.from({length: 8}, (_, index) => index);

  const isVisible = useIsFocused();

  const [isLoading, setIsLoading] = useState(true);
  const [subcategory, setSubCategory] = useState([]);

  async function fetchData() {
    try {
      const cat = await API.getSubCategoriesByCatId(catId);

      if (cat.success === 'true') {
        setSubCategory(cat.extraData.subcategory);
        setIsLoading(false);
      } else {
        ToastAlertMsg('No Sub Category Found');
        setSubCategory([]);
        setIsLoading(false);
        props.navigation.goBack();
      }
    } catch (error) {
      alert(error);
    }
  }
  useEffect(() => {
    fetchData();
  }, [isVisible]);

  return (
    <View style={styles.conatiner}>
      {isLoading ? (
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
      ) : subcategory.length > 0 ? (
        <SubCategoryCard
          data={subcategory}
          CatId={catId}

          //onPress={() => navigation.navigate('CategoryProduct')}
        />
      ) : (
        <Text style={styles.errorText}>No categories available</Text>
      )}
    </View>
  );
}
