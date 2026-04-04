import React, {useRef, useState, useEffect} from 'react';
import {View, Dimensions, StyleSheet, Image, FlatList} from 'react-native';
import {COLORS} from '../constants/colors';

const {width} = Dimensions.get('window');

export default function ImageCarousel({banner}) {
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
    }, 2800);

    return () => clearInterval(timer);
  }, [banner]);

  const renderItem = ({item}) => {
    return (
      <View style={styles.item}>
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
          const index = Math.round(
            event.nativeEvent.contentOffset.x / (width - 60),
          );
          setActiveIndex(index);
        }}
        getItemLayout={(_, index) => ({
          length: width - 60,
          offset: (width - 60) * index,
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
    paddingBottom: 10,
    // paddingTop: 5,
  },
  item: {
    width: width - 60,
    height: 150,
    marginVertical: 10,
    elevation: 3,
    borderWidth: 0,
    borderRadius: 10,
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
    resizeMode: 'stretch',
    width: width - 60,
    height: 150,
  },

  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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
