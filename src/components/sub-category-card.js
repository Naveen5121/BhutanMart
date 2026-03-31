import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {COLORS} from '../constants/colors';
import {FONT_FAMILY} from '../constants/font-family';
import {useNavigation} from '@react-navigation/native';

export default function SubCategoryCard({data, onPress, CatId}) {
  const navigation = useNavigation();
  const renderItems = items => {
    return (
      <>
        {items.map((data, i) => {
          return (
            <TouchableOpacity
              style={styles.itemContainer}
              key={i}
              onPress={() =>
                navigation.navigate('CategoryProduct', {
                  subcatId: data.id,
                  subcatName: data.subcategory_name,
                  catId: CatId, // Passing catId
                })
              }>
              <View style={styles.imgContainer}>
                <Image
                  source={{
                    uri:
                      data.image ||
                      'https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg',
                  }}
                  style={styles.catimg}
                />
              </View>
              <Text style={styles.catname}>{data.subcategory_name}</Text>
            </TouchableOpacity>
          );
        })}
      </>
    );
  };

  return (
    <View style={styles.cotainer}>
      <View style={styles.rowContainer}>{renderItems(data?.slice(0, 4))}</View>
      <View style={styles.rowContainer}>{renderItems(data?.slice(4))}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  cotainer: {
    marginVertical: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 25,
  },
  imgContainer: {
    width: '100%',
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#fafafa',
    marginBottom: 8,
    padding: 6,
  },
  catimg: {width: '100%', height: '100%', resizeMode: 'contain'},
  catname: {
    textAlign: 'center',
    fontSize: 12,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
  },
  itemContainer: {
    width: '22%',
    justifyContent: 'center',
    alignItems: 'center',
    //backgroundColor: 'pink',
  },
});
