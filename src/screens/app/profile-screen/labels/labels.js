import {
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {COLORS} from '../../../../constants/colors';
import {FONT_FAMILY} from '../../../../constants/font-family';
import Feather from 'react-native-vector-icons/Feather';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {ICONS} from '../../../../constants/icons';
import CustomBtn from '../../../../components/custom-btn';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AuthContext} from '../../../../../auth-context';

export default function Labels(props) {
  const [isLoading, setIsLoading] = useState(true);
  const emptyArray = Array.from({length: 15}, (_, index) => index);
  const {signOut} = React.useContext(AuthContext).authContext;
  const signOutUser = async () => {
    try {
      await AsyncStorage.removeItem('userId');
      await AsyncStorage.removeItem('accessToken');
      signOut({});
      //setModalVisible(!isModalVisible);
    } catch (e) {
      console.log(e);
    }
  };

  const {userProfile} = React.useContext(AuthContext);
  console.log(userProfile);

  const list = [
    {
      labelname: 'Your Orders',
      image: ICONS.BOY,

      onPress: () => {
        props.navigation.navigate('Home', {screen: 'Items_'});
      },
    },
    /* {
      labelname: 'Claim',
      image: ICONS.FILE,
      onPress: () => props.navigation.navigate('Claim'),
    }, */
    // {
    //   labelname: 'Address Book',
    //   image: ICONS.BOY,
    //   onPress: () => {},
    //   divider: true,
    // },

    /*  
    
    {
      labelname: 'Wallet',
      image: ICONS.BOY,

      onPress: () => {},
    },
    {
      labelname: 'My Coupons',
      image: ICONS.BOY,
      onPress: () => {},
    },
    {
      labelname: 'My Ratings & Reviews',
      image: ICONS.STAR,

      onPress: () => props.navigation.navigate('RatingAndReview'),
    },  {
      labelname: 'Refer & Earn',
      image: ICONS.BOY,

      divider: true,
      onPress: () => {},
    },*/

    // {
    //   labelname: 'AboutUs',
    //   image: ICONS.BOY,
    //   onPress: () => {},
    // },

    // {
    //   labelname: 'Terms & Privacy',
    //   onPress: () => {},
    //   image: ICONS.BOY,
    // },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={{paddingTop: 10}}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {isLoading && (
            <View style={{padding: 15}}>
              <View style={styles.topContainerSkeleton}>
                <SkeletonPlaceholder
                  borderRadius={4}
                  backgroundColor={COLORS.LIGHT_PURPLE}
                  highlightColor={'#F9F8F8'}>
                  <View style={{flexDirection: 'row'}}>
                    <View style={styles.nameContainer} />
                    <View style={{flex: 1}}>
                      <View style={styles.nameSkeleton} />
                      <View style={styles.infoSkeleton} />
                      <View style={styles.infoSkeleton} />
                    </View>
                  </View>
                </SkeletonPlaceholder>
              </View>
              <View style={styles.topContainerSkeleton}>
                <SkeletonPlaceholder
                  borderRadius={4}
                  backgroundColor={COLORS.LIGHT_PURPLE}
                  highlightColor={'#F9F8F8'}>
                  {emptyArray.map((_, i) => (
                    <View style={styles.listSkeleton} key={i}>
                      <SkeletonPlaceholder
                        borderRadius={4}
                        backgroundColor={COLORS.LIGHT_PURPLE}
                        highlightColor={'#F9F8F8'}>
                        <View style={{flexDirection: 'row'}}>
                          <View style={styles.listIconSkeleton} />
                          <View style={styles.listHeadingSkeleton} />
                        </View>
                      </SkeletonPlaceholder>
                    </View>
                  ))}
                </SkeletonPlaceholder>
              </View>
            </View>
          )}
        </ScrollView>
      </View>
      <View style={styles.topContainer}>
        <View style={styles.nameContainer}>
          <Text style={styles.nameletter}>{userProfile?.name[0]}</Text>
        </View>

        <View style={{flex: 1}}>
          <Text style={styles.name}>{userProfile?.name}</Text>
          <Text style={styles.number}>+91 {userProfile?.phone}</Text>
        </View>
        <TouchableOpacity
          onPress={() => props.navigation.navigate('EditProfile', userProfile)}>
          <Feather name="edit" size={24} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </View>
      <View style={{flex: 1, padding: 15}}>
        {list.map((data, i) => (
          <View key={i}>
            <TouchableOpacity style={styles.tabsList} onPress={data.onPress}>
              <Image source={data.image} style={styles.icon} />
              <Text style={styles.servicetxt}>{data.labelname}</Text>
            </TouchableOpacity>
            {data.divider && <View style={styles.divider} />}
          </View>
        ))}
      </View>

      <View style={{padding: 10}}>
        <CustomBtn
          marginVertical={20}
          title="SignOut"
          onPress={() => signOutUser()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    paddingTop: 5,
  },
  nameContainer: {
    height: 85,
    width: 85,
    borderRadius: 100,
    backgroundColor: '#f7f8f9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  nameletter: {
    fontSize: 22,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primarySemiBold,
  },
  name: {
    fontSize: 18,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primaryMedium,
  },
  number: {
    fontSize: 14,
    color: COLORS.BLACK,
    fontFamily: FONT_FAMILY.primary,
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 8,
    borderColor: COLORS.EXTRALIGHT_GREY,
    paddingBottom: 10,
    paddingHorizontal: 15,
  },
  topContainerSkeleton: {
    backgroundColor: COLORS.WHITE,
    borderBottomWidth: 7.5,
    borderColor: COLORS.LIGHT_PURPLE,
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
  listHeadingSkeleton: {
    height: 30,
    width: 200,
  },
  listIconSkeleton: {
    height: 30,
    width: 30,
    marginRight: 20,
  },
  listSkeleton: {
    height: 50,
    borderBottomWidth: 0.5,
    borderColor: COLORS.LIGHT_PURPLE,
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BG,
    marginVertical: 7.5,
    margin: 2.5,
  },
  tabsList: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  icon: {
    height: 20,
    width: 20,
    resizeMode: 'contain',
    marginRight: 15,
  },
  servicetxt: {
    fontSize: 14,
    color: '#434554',
    fontFamily: FONT_FAMILY.primary,
    flex: 1,
  },
});
