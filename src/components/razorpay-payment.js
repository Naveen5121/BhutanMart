import {COLORS} from '../constants/colors';
import RazorpayCheckout from 'react-native-razorpay';
import {IMAGES} from '../constants/images';
import {Image} from 'react-native';
import {ICONS} from '../constants/icons';

const PAYMENT = {
  async RazorpayPayment(profile, amount) {
    try {
      var options = {
        description: 'Payment',
        image: Image.resolveAssetSource(ICONS.BOY).uri,
        currency: 'INR',
        key: 'rzp_test_HkzyriLfjgebbp',
        //  key: 'rzp_live_rH0os9KDCKqqw9',
        amount: parseFloat(amount.replace(/,/g, '')) * 100,
        // amount: 100 * 100,
        name: 'Mart',
        notify: {
          sms: true,
        },
        prefill: {
          email: profile.email,
          contact: profile.phone,
          name: profile.name,
        },
        theme: {color: COLORS.PRIMARY},
      };
      const data = await RazorpayCheckout.open(options);

      if (data) {
        return data;
      } else {
        return false;
      }
    } catch (error) {
      return error.response;
    }
  },
};

export {PAYMENT};
