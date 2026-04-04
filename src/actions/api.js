import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  makeGetRequest,
  makeGetRequestWithToken,
  makePostRequest,
  makePostRequestWithToken,
} from './apiService';

const BASE_URL = 'https://bhutanmart.in/Api';

//const BASE_URL = 'https://Admin.bulkmart.co.in/Api';

const API = {
  async setLoginData(phone_no) {
    try {
      const data = await makePostRequest(BASE_URL + '/login', {
        phone_no,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getOtpData(otp, phone_no) {
    //  console.log(otp, phone);
    try {
      const data = await makePostRequest(BASE_URL + '/verify_otp', {
        phone_no,
        otp,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setForgotPassword(emailId) {
    try {
      const data = await makePostRequest(BASE_URL + '/forgot_password', {
        email: emailId,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setChangePassword(oldPassword, newPassword, confirmNewPassword) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/change_password',
        {
          old_password: oldPassword,
          new_password: newPassword,
          c_password: confirmNewPassword,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setRegistrationData(name, email) {
    console.log(name, email);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/user_registration',
        {
          name,
          email,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getBannerImages() {
    try {
      const data = await makeGetRequest(BASE_URL + '/banner');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getHomeScreenItems() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/item');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getCategories() {
    try {
      const data = await makeGetRequest(BASE_URL + '/category');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getMainCategories() {
    try {
      const data = await makeGetRequest(BASE_URL + '/main_category');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getCategoryByMainCategoriesId(id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/category_by_main_category',
        {
          main_category_id: id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getSubCategoriesByCatId(id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/subcategory_by_category_id',
        {
          category_id: id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getItemsList() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/product');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getProductListByCatSubcatId(category_id, subcategory_id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/product_by_category_subcategory',
        {
          category_id: category_id,
          subcategory_id: subcategory_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getFilterData(name, category_id, subcategory_id, order_by) {
    console.log(name, category_id, subcategory_id, order_by);
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/filter', {
        name,
        category_id,
        subcategory_id,
        order_by,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getServicesListByServiceType() {
    try {
      const data = await makeGetRequestWithToken(
        BASE_URL + '/service_list_by_service_type',
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getServicesList() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/service_list');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getProductListByCatIdandSubCatId(category_id, subcategory_id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/product_by_category_subcategory',
        {
          category_id: category_id,
          subcategory_id: subcategory_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getProductList(category_id) {
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/product_list', {
        category_id: category_id,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getSortProductList(category_id, sortId) {
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/sorting', {
        category_id: category_id,
        sort_by: sortId,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getFilterProductList(category_id, minVal, maxVal) {
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/filter', {
        category_id: category_id,
        min_val: minVal,
        max_val: maxVal,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getSearchItem(keyword) {
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/search', {
        keyword: keyword,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setPurchasePlan(plan_id) {
    console.log(plan_id);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/user_subscribe_plan',
        {
          plan_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getProductDetails(product_id) {
    console.log(product_id);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/product_detail',
        {
          product_id: product_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setAddToCart(product_id, qty, salerate, name) {
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/add_to_cart', {
        product_id: product_id,
        qty: qty,
        salerate: salerate,
        name: name,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setManageWishlist(product_id, isWishlist) {
    console.log(product_id);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/manage_wishlist',
        {
          product_id: product_id,
          is_wishlist: isWishlist,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setAddShippingAddress(
    name,
    address,
    city,
    state,
    pin,
    address_type,
    landmark,
    mobNo,
  ) {
    console.log(name, address, city, state, pin, address_type, landmark, mobNo);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/add_shipping_address',
        {
          name: name,
          address: address,
          city: city,
          state: state,
          pin: pin,
          address_type: address_type,
          landmark: landmark,
          mobile: mobNo,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setUpdateShippingAddress(
    name,
    address_id,
    address,
    city,
    state,
    pin,
    address_type,
    landmark,
    mobNo,
  ) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/update_app_users_address',
        {
          name: name,
          address_id: address_id,
          address: address,
          city: city,
          state: state,
          pin: pin,
          address_type: address_type,
          landmark: landmark,
          mobile: mobNo,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setDefaultShippingAddress(address_id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/set_default_shipping_address',
        {
          address_id: address_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setDeleteShippingAddress(address_id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/delete_shipping_address',
        {
          address_id: address_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getShippingAddress() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/get_all_address');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getWishlist() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/get_wishlist');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getCartList() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/view_cart');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getAllOrders() {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/get_all_order_by_custumer_id',
        {
          mart_service: '0',
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getAllServiceBooking() {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/get_all_services_order_by_custumer_id',
        {
          mart_service: '1',
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setUpdateCart(product_id, qty, salerate, name, edit_id) {
    console.log(product_id, qty, salerate, name, edit_id);

    try {
      const data = await makePostRequestWithToken(BASE_URL + '/update_cart', {
        product_id: product_id,
        qty: qty,
        salerate: salerate,
        name: name,
        edit_id: edit_id,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setDeleteItemInCart(edit_id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/delete_item_in_cart',
        {
          edit_id: edit_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getOrderByStatus(order_status) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/get_order_by_status',
        {
          order_status: order_status,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getOrderDetails(order_id) {
    console.log(order_id);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/order_detail_by_id',
        {
          order_id: order_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getServiceBookingDetails(order_id) {
    console.log(order_id + 'order_id');
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/service_order_detail_by_id',
        {
          order_id: order_id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setPlaceOrder(payment_id, addrId, payMethod, datetime) {
    console.log(payment_id, addrId, payMethod, datetime);
    try {
      const data = await makePostRequestWithToken(BASE_URL + '/place_order', {
        payment_id,
        address_id: addrId,
        payment_mode: payMethod,

        delivery_date_time: datetime,
      });

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getUserProfile() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/view_profile');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        //console.log('Token Expire');
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getCouponList() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/coupon');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setUserProfile(name, email) {
    // console.log(imageData);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/update_profile',
        {
          name: name,
          email: email,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async setBookService(
    serviceId,
    bookingDate,
    selectedTimeSlot,
    addrId,
    reason,
    orderId,
    paymentMode,
    prd_image1,
    plan_type,
    subs_id,
    coupon_code,
  ) {
    console.log(coupon_code);
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/place_order_service',
        {
          service_id: serviceId,
          address_id: addrId,
          service_date: bookingDate,
          service_time: selectedTimeSlot,
          description: reason,
          orderId,
          payment_mode: paymentMode,
          prd_image1,
          plan_type,
          subs_id,
          coupon_code,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getStateList() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/get_all_state');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getCityListByStateId(id) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/get_city_by_state',
        {
          state_id: id,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getPinCodeListByCityId(id, stateId) {
    try {
      const data = await makePostRequestWithToken(
        BASE_URL + '/get_pin_by_city_state',
        {
          city_id: id,
          state_id: stateId,
        },
      );

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getAboutUs() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/about_us');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getContactDetails() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/support');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getTc() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/terms_condition');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },

  async getPrivacyPolicy() {
    try {
      const data = await makeGetRequestWithToken(BASE_URL + '/privacy_policy');

      if (data && (data.success === true || data.success === 'true')) {
        return data;
      } else {
        return 0;
      }
    } catch (error) {
      return error.response;
    }
  },
};

export default API;

