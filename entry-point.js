import * as React from 'react';
import {StatusBar, Platform, Alert, Linking} from 'react-native';
import {AuthContext} from './auth-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SplashScreen from 'react-native-splash-screen';
import API from './src/actions/api';
import Geolocation from 'react-native-geolocation-service';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import ToastAlertMsg from './src/components/toast-alert-msg';

export default function App() {
  const [state, dispatch] = React.useReducer(
    (prevState, action) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.token,
            userId: action.id,
            isLoading: false,
            location: action.location,
            userProfile: action.userProfile,
            cartCount: action.cartCount,
          };
        case 'USER_PROFILE':
          return {
            ...prevState,
            userProfile: action.userProfile,
          };
        case 'SIGN_IN':
          return {
            ...prevState,
            isLoggedIn: true,
            userToken: action.token,
            userId: action.id,
          };
        case 'SIGN_OUT':
          return {
            ...prevState,
            isLoggedIn: false,
            userToken: null,
            userId: null,
            userProfile: null,
            cartCount: 0,
            location: null,
          };
        case 'CART_COUNT':
          return {
            ...prevState,
            cartCount: action.cartCount,
          };
        default:
          return prevState;
      }
    },
    {
      isLoading: true,
      isLoggedIn: false,
      userToken: null,
      userId: null,
      location: null,
      userProfile: null,
      cartCount: 0,
    },
  );

  const checkLocationPermissions = async () => {
    const permission =
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
        : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE;

    const result = await check(permission);

    if (result === RESULTS.GRANTED) return true;

    if (result === RESULTS.DENIED) {
      const requestResult = await request(permission);
      return requestResult === RESULTS.GRANTED;
    }

    if (result === RESULTS.BLOCKED) {
      Alert.alert(
        'Location Permission Blocked',
        'Please enable location permissions in your device settings.',
        [{text: 'OK', onPress: () => Linking.openSettings()}],
      );
      return false;
    }

    return false;
  };

  const enableLocationServices = async () => {
    const permissionGranted = await checkLocationPermissions();
    if (!permissionGranted) return null;

    return new Promise(resolve => {
      Geolocation.getCurrentPosition(
        async position => {
          const locationData = position.coords;
          let location = null;

          if (locationData) {
            const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${locationData.latitude},${locationData.longitude}&key=AIzaSyAFS0kC-hMtp-8LXWndJGchIPIeTVtucHM`;

            try {
              const response = await fetch(url);
              const json = await response.json();

              if (json.status === 'OK' && json.results.length > 0) {
                location = json.results[0];
              }
            } catch (error) {
              console.error('Geocoding API error:', error);
            }
          }

          resolve(location);
        },
        error => {
          console.error('Geolocation error:', error);
          ToastAlertMsg('Location Error', error.message);
          // Location is optional for auth flow; continue app bootstrap.
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 120000,
          maximumAge: 1000,
        },
      );
    });
  };

  React.useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken = null,
        userId = null,
        cartCount = 0,
        location = null,
        userProfile = null;

      try {
        userToken = await AsyncStorage.getItem('accessToken');
        userId = await AsyncStorage.getItem('userId');

        if (userToken && userId) {
          const profile = await API.getUserProfile();
          const cart = await API.getCartList();

          if (profile.success === 'true') {
            userProfile = profile.extraData.profile;
          }

          if (cart.success === 'true') {
            cartCount = cart.extraData.cart.length;
          }

          location = await enableLocationServices();

          dispatch({
            type: 'RESTORE_TOKEN',
            token: userToken,
            id: userId,
            location,
            userProfile,
            cartCount,
          });
        } else {
          dispatch({
            type: 'RESTORE_TOKEN',
            token: null,
            id: null,
            location: null,
            userProfile: null,
            cartCount: 0,
          });
        }
      } catch (e) {
        console.error('App init error:', e);
        dispatch({
          type: 'RESTORE_TOKEN',
          token: userToken,
          id: userId,
          location: null,
          userProfile: null,
          cartCount: 0,
        });
      }

      SplashScreen.hide();
    };

    bootstrapAsync();
  }, []);

  const authContext = React.useMemo(
    () => ({
      signIn: async data => {
        try {
          await AsyncStorage.setItem('accessToken', data.token);
          await AsyncStorage.setItem('userId', data.id);

          dispatch({
            type: 'SIGN_IN',
            token: data.token,
            id: data.id,
          });

          const location = await enableLocationServices();
          const profile = await API.getUserProfile();
          const cart = await API.getCartList();

          dispatch({
            type: 'RESTORE_TOKEN',
            token: data.token,
            id: data.id,
            location,
            userProfile:
              profile.success === 'true' ? profile.extraData.profile : null,
            cartCount: cart.success === 'true' ? cart.extraData.cart.length : 0,
          });
        } catch (e) {
          console.error('SignIn error:', e);
        }
      },
      signOut: async () => {
        await AsyncStorage.removeItem('accessToken');
        await AsyncStorage.removeItem('userId');
        dispatch({type: 'SIGN_OUT'});
      },
      updateUserProfile: async data => {
        dispatch({type: 'USER_PROFILE', userProfile: data.userProfile});
      },
      updateCartCount: async data =>
        dispatch({type: 'CART_COUNT', cartCount: data.cartCount}),
    }),
    [],
  );

  return (
    <>
      <StatusBar
        translucent={true}
        backgroundColor={'transparent'}
        barStyle="dark-content"
      />
      <AuthContext.Provider
        value={{
          authContext,
          userProfile: state.userProfile,
          cartCount: state.cartCount,
          location: state.location,
        }}>
        {state.isLoading
          ? null
          : (() => {
              const shouldShowApp = state.userToken && state.userId;
              const Navigator = shouldShowApp
                ? require('./src/navigations/app-navigator').default
                : require('./src/navigations/auth-navigator').default;

              return <Navigator />;
            })()}
      </AuthContext.Provider>
    </>
  );
}
