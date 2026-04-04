import React, {useRef, useState, useEffect} from 'react';
import {View, Dimensions, StyleSheet, Image, FlatList} from 'react-native';
import {COLORS} from '../constants/colors';
// import {IMAGES} from '../constants/images';
// import ImageLoader from './image-loader';
const {width} = Dimensions.get('window');

export default function ProductImagesCarousel({banner}) {
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!banner?.length || banner.length < 2) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex(prev => {
        const next = (prev + 1) % banner.length;
        listRef.current?.scrollToIndex({index: next, animated: true});
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [banner]);

  const renderItem = ({item}) => {
    return (
      <View style={styles.item} key={item.id}>
        <Image source={{uri: item.image}} style={styles.image} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={banner}
        keyExtractor={(item, index) => `${item?.id || index}`}
        renderItem={renderItem}
        onMomentumScrollEnd={event => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />
      <View style={styles.dotContainer}>
        {banner.map((_, i) => (
          <View key={i} style={activeIndex === i ? styles.activeDot : styles.dot} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.WHITE,
    // marginBottom: 10,
    //paddingBottom: 10,
    // paddingTop: 5,
  },
  item: {
    width: width,
    height: width + 25,
    marginBottom: 10,
    // elevation: 3,
    borderWidth: 0,
    borderRadius: 0,
    overflow: 'hidden',
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    borderRadius: 20,
  },
  image: {
    resizeMode: 'contain',
    width: width - 10,
    height: width + 25,
    //backgroundColor: 'pink',
  },

  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  activeDot: {
    height: 8,
    width: 8,
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 5,
    marginHorizontal: 2.5,
  },
  dot: {
    height: 5,
    width: 5,
    borderRadius: 3.5,
    backgroundColor: COLORS.GREY,

    marginHorizontal: 2.5,
  },
});
