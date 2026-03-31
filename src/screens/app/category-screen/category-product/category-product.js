// import React, {useEffect, useRef, useContext, useState} from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Animated,
//   Image,
// } from 'react-native';
// import styles from './style';
// import {useIsFocused} from '@react-navigation/native';
// import API from '../../../../actions/api';
// import ToastAlertMsg from '../../../../components/toast-alert-msg';
// // import BorderProductCard from '../../../../components/border-product-card';
// import ActivityLoader from '../../../../components/activity-loader';
// import {COLORS} from '../../../../constants/colors';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import RBSheet from 'react-native-raw-bottom-sheet';
// import BorderProductCard from '../../../../components/border-product-card2';
// import {AuthContext} from '../../../../../auth-context';

// export default function CategoryProduct(props) {
//   const {subcatName, catId} = props.route.params;
//   const isVisible = useIsFocused();
//   const refRBSheet = useRef();
//   const filterrefRBSheet = useRef();
//   const [subCategory, setSubCategory] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [noData, setNoData] = useState(false);
//   const [items, setItems] = useState([]);
//   const [isProductLoading, setIsProductLoading] = useState(true);
//   const [selectedType, setSelectedType] = useState(null);
//   const [selectedSubCategory, setSelectedSubCategory] = useState(null);
//   const {updateCartCount} = useContext(AuthContext).authContext;
//   const [isBtnLoading, setIsBtnLoading] = useState(false);
//   const [qty, setQty] = useState(1);
//   const translateY = useState(new Animated.Value(100))[0]; // Fix animation reference
//   const [cartCount, setCartCount] = useState(0);

//   async function fetchData() {
//     try {
//       const cat = await API.getSubCategoriesByCatId(catId);

//       if (cat.success === 'true' && cat.extraData.subcategory.length > 0) {
//         setSubCategory(cat.extraData.subcategory);
//         const firstSubCategoryId = cat.extraData.subcategory[0].id;
//         setSelectedSubCategory(firstSubCategoryId);
//         getProductListById(firstSubCategoryId);
//       } else {
//         ToastAlertMsg('No Sub Category Found');
//         setSubCategory([]);
//         props.navigation.goBack();
//       }
//     } catch (error) {
//       console.error('Error fetching subcategories:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   async function getProductListById(selectedCatId) {
//     try {
//       setIsProductLoading(true);
//       setSelectedSubCategory(selectedCatId);

//       const data = await API.getProductListByCatIdandSubCatId(
//         catId,
//         selectedCatId,
//       );

//       if (data.success === 'true') {
//         setItems(data.extraData.items);
//         setNoData(false);
//       } else {
//         setItems([]);
//         setNoData(true);
//       }
//     } catch (error) {
//       console.error('Error fetching products:', error);
//     } finally {
//       setIsProductLoading(false);
//     }
//   }

//   async function updateCart() {
//     try {
//       const cart = await API.getCartList();
//       if (cart.success === 'true') {
//         const count = cart.extraData.cart.length;

//         setCartCount(count);
//         updateCartCount({cartCount: count});

//         // if (count > 0) {
//         //   setShowFloating(true); // Ensure visibility

//         //   // Animate the button into view
//         //   Animated.timing(translateY, {
//         //     toValue: 0,
//         //     duration: 300,
//         //     useNativeDriver: true,
//         //   }).start();
//         // }
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function addToCart(productId, qty, salerate, name) {
//     try {
//       //setIsLoading(true);
//       const data = await API.setAddToCart(productId, qty, salerate, name);

//       if (data.success === 'true') {
//         updateCart();
//         ToastAlertMsg('Product Added To Cart');
//         setIsLoading(false);
//       } else {
//         ToastAlertMsg('Something Went Wrong');
//         setIsLoading(false);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function applyFilter() {
//     // const name = ''; // If you have a search bar, use its value
//     const category_id = catId;
//     const subcategory_id = selectedSubCategory;
//     const order_by = selectedType;

//     const filteredData = await API.getFilterData(
//       '0',
//       category_id,
//       subcategory_id,
//       order_by,
//     );

//     if (filteredData.success === 'true') {
//       setItems(filteredData.extraData.items); // Update state with filtered results
//       refRBSheet.current.close();
//       setIsLoading(false);
//     } else {
//       ToastAlertMsg('No products found');
//       setIsLoading(false);
//     }
//   }

//   useEffect(() => {
//     if (isVisible) {
//       fetchData();
//     }
//   }, [isVisible]);

//   if (isLoading) {
//     return <ActivityLoader />;
//   }

//   return (
//     <View style={styles.container}>
//       <View style={styles.containerRow}>
//         <View style={styles.catContainer}>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             {subCategory.map((item, i) =>
//               selectedSubCategory === item.id ? (
//                 <TouchableOpacity
//                   style={styles.activeTab}
//                   key={i}
//                   onPress={() => getProductListById(item.id)}>
//                   <Image source={{uri: item.image}} style={styles.image} />
//                   <View style={styles.borderLine} />
//                   <Text style={styles.activeTabTitle}>
//                     {item.subcategory_name}
//                   </Text>
//                 </TouchableOpacity>
//               ) : (
//                 <TouchableOpacity
//                   style={styles.tab}
//                   key={i}
//                   onPress={() => getProductListById(item.id)}>
//                   <Image source={{uri: item.image}} style={styles.image} />
//                   <Text style={styles.tabTitle}>{item.subcategory_name}</Text>
//                 </TouchableOpacity>
//               ),
//             )}
//             <View style={styles.tabSpace} />
//           </ScrollView>
//         </View>
//         <View style={{flex: 1}}>
//           <View>
//             <ScrollView
//               horizontal={true}
//               style={{paddingLeft: 5, paddingVertical: 5}}>
//               <View style={styles.filterRow}>
//                 <TouchableOpacity
//                   style={styles.filterblock}
//                   onPress={() => filterrefRBSheet.current.open()}>
//                   <Text style={styles.filetname}>Filter</Text>
//                   <AntDesign
//                     name="caretdown"
//                     size={10}
//                     color={COLORS.BLACK}
//                     style={{marginBottom: 2.5}}
//                   />
//                 </TouchableOpacity>
//                 <TouchableOpacity
//                   style={styles.filterblock}
//                   onPress={() => refRBSheet.current.open()}>
//                   <Text style={styles.filetname}>Sort</Text>
//                   <AntDesign
//                     name="caretdown"
//                     size={10}
//                     color={COLORS.BLACK}
//                     style={{marginBottom: 2.5}}
//                   />
//                 </TouchableOpacity>
//                 <View style={styles.filterblock}>
//                   <Text style={styles.filetname}>Brand</Text>
//                   <AntDesign
//                     name="caretdown"
//                     size={10}
//                     color={COLORS.BLACK}
//                     style={{marginBottom: 2.5}}
//                   />
//                 </View>
//               </View>
//             </ScrollView>
//           </View>
//           <ScrollView showsVerticalScrollIndicator={false}>
//             <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
//               {items.map((item, i) => (
//                 <BorderProductCard
//                   item={item}
//                   key={i}
//                   addToCart={() =>
//                     addToCart(item.product_id, '1', item.salerate, item.name)
//                   }
//                 />
//               ))}
//             </View>
//           </ScrollView>
//         </View>
//       </View>
//       <RBSheet
//         ref={refRBSheet}
//         closeOnDragDown={true}
//         closeOnPressMask={false}
//         height={250}
//         customStyles={styles.Rbsheet}>
//         <View style={{padding: 10}}>
//           <View style={{borderTopLeftRadius: 20}}>
//             <Text style={styles.bsHeading}>Sort By</Text>
//             <View style={styles.divider} />

//             <View style={styles.ratioBtnContainer}>
//               {[
//                 {title: 'Relevance (default)', id: '0'},

//                 {title: 'Price (low to high)', id: '1'},
//                 {title: 'Price (high to low)', id: '2'},
//               ].map((data, i) => (
//                 <TouchableOpacity
//                   key={i}
//                   style={styles.radioBtnListRow}
//                   onPress={() => setSelectedType(data.id)}>
//                   <View style={styles.radioBtn}>
//                     {data.id === selectedType && (
//                       <View style={styles.selectedRadioBtn} />
//                     )}
//                   </View>
//                   <Text style={styles.subHeading}>{data.title}</Text>
//                 </TouchableOpacity>
//               ))}

//               <TouchableOpacity
//                 style={{
//                   backgroundColor: COLORS.PINK,
//                   height: 48,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//                 onPress={() => applyFilter()}>
//                 <Text>Apply</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       </RBSheet>

//       <RBSheet
//         ref={filterrefRBSheet}
//         closeOnDragDown={true}
//         closeOnPressMask={false}
//         height={250}
//         customStyles={styles.Rbsheet2}>
//         <View style={{}}>
//           <View style={{borderTopLeftRadius: 20}}>
//             <Text style={styles.bsHeading}>Filter</Text>
//             <View style={styles.divider} />
//             <View style={styles.catContainer}>
//               <ScrollView showsVerticalScrollIndicator={false}>
//                 {[
//                   {title: 'Brand', id: '0'},
//                   {title: 'Type', id: '1'},
//                 ].map((item, i) =>
//                   catId === item.id ? (
//                     <TouchableOpacity
//                       style={styles.filteractiveTab}
//                       key={i}
//                       // onPress={() => getProductListById(item.id)}
//                     >
//                       <View style={styles.borderLine} />
//                       <Text style={styles.filteractiveTabTitle}>
//                         {item.title}
//                       </Text>
//                     </TouchableOpacity>
//                   ) : (
//                     <TouchableOpacity
//                       style={styles.filtertab}
//                       key={i}
//                       // onPress={() => getProductListById(item.id)}
//                     >
//                       <Text style={styles.filtertabTitle}>{item.title}</Text>
//                     </TouchableOpacity>
//                   ),
//                 )}

//                 <View style={styles.tabSpace} />
//               </ScrollView>
//             </View>
//           </View>
//         </View>
//       </RBSheet>
//     </View>
//   );
// }

/////////////////////////////////////////////////////

import React, {useEffect, useRef, useContext, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import styles from './style';
import {useIsFocused} from '@react-navigation/native';
import API from '../../../../actions/api';
import ToastAlertMsg from '../../../../components/toast-alert-msg';
// import BorderProductCard from '../../../../components/border-product-card';
import ActivityLoader from '../../../../components/activity-loader';
import {COLORS} from '../../../../constants/colors';
import AntDesign from 'react-native-vector-icons/AntDesign';
import RBSheet from 'react-native-raw-bottom-sheet';
import BorderProductCard from '../../../../components/border-product-card2';
import {AuthContext} from '../../../../../auth-context';

export default function CategoryProduct(props) {
  const {subcatName, catId} = props.route.params;
  const {updateCartCount} = useContext(AuthContext).authContext;
  const isVisible = useIsFocused();
  const refRBSheet = useRef();
  const filterrefRBSheet = useRef();
  const [subCategory, setSubCategory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [noData, setNoData] = useState(false);
  const [items, setItems] = useState([]);
  const [isProductLoading, setIsProductLoading] = useState(true);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [isBtnLoading, setIsBtnLoading] = useState(false);
  const [qty, setQty] = useState(1);
  const translateY = useState(new Animated.Value(100))[0]; // Fix animation reference
  const [cartCount, setCartCount] = useState(0);
  const [cartList, setCartList] = useState([]);

  async function fetchData() {
    try {
      const cat = await API.getSubCategoriesByCatId(catId);
      const cart = await API.getCartList();

      if (cat.success === 'true' && cat.extraData.subcategory.length > 0) {
        setSubCategory(cat.extraData.subcategory);
        const firstSubCategoryId = cat.extraData.subcategory[0].id;
        setSelectedSubCategory(firstSubCategoryId);
        getProductListById(firstSubCategoryId);
      } else {
        ToastAlertMsg('No Sub Category Found');
        setSubCategory([]);
        props.navigation.goBack();
      }

      if (cart.success === 'true') {
        setCartList(cart.extraData.cart);
      }
    } catch (error) {
      console.error('Error fetching subcategories:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function updateCart() {
    try {
      const cart = await API.getCartList();
      if (cart.success === 'true') {
        const count = cart.extraData.cart.length;
        console.log('Count======>>>>', count);
        setCartList(cart.extraData.cart);
        setCartCount(count);
        updateCartCount({cartCount: count});
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getProductListById(selectedCatId) {
    try {
      setIsProductLoading(true);
      setSelectedSubCategory(selectedCatId);

      const data = await API.getProductListByCatIdandSubCatId(
        catId,
        selectedCatId,
      );

      if (data.success === 'true') {
        setItems(data.extraData.items);
        setNoData(false);
      } else {
        setItems([]);
        setNoData(true);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsProductLoading(false);
    }
  }

  async function addToCart(productId, qty, salerate, name) {
    try {
      const data = await API.setAddToCart(productId, qty, salerate, name);

      if (data.success === 'true') {
        const cart = await API.getCartList();
        if (cart.success === 'true') {
          setCartList(cart.extraData.cart);
          updateCartCount({cartCount: cart.extraData.cart.length});
        }

        setIsLoading(false);
      } else {
        ToastAlertMsg('Something Went Wrong');
        setIsLoading(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function addQuantity(product_id, qty, salerate, name, edit_id) {
    try {
      // setIsLoading(true);
      if (parseInt(qty) < 10) {
        let objIndex = cartList.findIndex(obj => obj.product_id == product_id);
        cartList[objIndex].qty = parseInt(qty) + 1;
        // console.log('After update: ', cartList[objIndex]);
        let newArray = [...cartList];
        setCartList(newArray);

        const data = await API.setUpdateCart(
          product_id,
          parseInt(qty) + 1,
          salerate,
          name,
          edit_id,
        );

        if (data.success === 'true') {
          // fetchData();
        } else {
          // ToastAlertMsg('Something Went Wrong');
          // fetchData();
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteQuantity(
    product_id,
    quantityInCart,
    salerate,
    name,
    editId,
  ) {
    try {
      if (parseInt(quantityInCart) > 1) {
        let objIndex = cartList.findIndex(obj => obj.product_id == product_id);
        if (objIndex !== -1) {
          cartList[objIndex].qty = parseInt(quantityInCart) - 1;
          let newArray = [...cartList];
          setCartList(newArray);

          const data = await API.setUpdateCart(
            product_id,
            parseInt(quantityInCart) - 1,
            salerate,
            name,
            editId,
          );

          if (data.success !== 'true') {
            ToastAlertMsg('Something Went Wrong');
          }
        }
      } else {
        deleteItemFromCart(editId);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteItemFromCart(edit_id) {
    setIsLoading(true);
    try {
      const data = await API.setDeleteItemInCart(edit_id);
      if (data.success === 'true') {
        setCartList(prev => prev.filter(item => item.edit_id !== edit_id));
        updateCart();
        fetchData();
      } else {
        ToastAlertMsg('Failed to remove from cart');
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function applyFilter() {
    // const name = ''; // If you have a search bar, use its value
    const category_id = catId;
    const subcategory_id = selectedSubCategory;
    const order_by = selectedType;

    const filteredData = await API.getFilterData(
      '0',
      category_id,
      subcategory_id,
      order_by,
    );

    if (filteredData.success === 'true') {
      setItems(filteredData.extraData.items);
      refRBSheet.current.close();
      setIsLoading(false);
    } else {
      ToastAlertMsg('No products found');
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (isVisible) {
      fetchData();
    }
  }, [isVisible]);

  if (isLoading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.containerRow}>
        <View style={styles.catContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {subCategory.map((item, i) =>
              selectedSubCategory === item.id ? (
                <TouchableOpacity
                  style={styles.activeTab}
                  key={i}
                  onPress={() => getProductListById(item.id)}>
                  <Image source={{uri: item.image}} style={styles.image} />
                  <View style={styles.borderLine} />
                  <Text style={styles.activeTabTitle}>
                    {item.subcategory_name}
                  </Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.tab}
                  key={i}
                  onPress={() => getProductListById(item.id)}>
                  <Image source={{uri: item.image}} style={styles.image} />
                  <Text style={styles.tabTitle}>{item.subcategory_name}</Text>
                </TouchableOpacity>
              ),
            )}
            <View style={styles.tabSpace} />
          </ScrollView>
        </View>
        <View style={{flex: 1}}>
          <View>
            <ScrollView
              horizontal={true}
              style={{paddingLeft: 5, paddingVertical: 5}}>
              <View style={styles.filterRow}>
                <TouchableOpacity
                  style={styles.filterblock}
                  onPress={() => filterrefRBSheet.current.open()}>
                  <Text style={styles.filetname}>Filter</Text>
                  <AntDesign
                    name="caretdown"
                    size={10}
                    color={COLORS.BLACK}
                    style={{marginBottom: 2.5}}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.filterblock}
                  onPress={() => refRBSheet.current.open()}>
                  <Text style={styles.filetname}>Sort</Text>
                  <AntDesign
                    name="caretdown"
                    size={10}
                    color={COLORS.BLACK}
                    style={{marginBottom: 2.5}}
                  />
                </TouchableOpacity>
                <View style={styles.filterblock}>
                  <Text style={styles.filetname}>Brand</Text>
                  <AntDesign
                    name="caretdown"
                    size={10}
                    color={COLORS.BLACK}
                    style={{marginBottom: 2.5}}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
              {items.map((item, i) => (
                <BorderProductCard
                  item={item}
                  key={i}
                  index={i}
                  catId={catId}
                  subCatId={selectedSubCategory}
                  cartList={cartList}
                  addToCart={addToCart}
                  addQuantity={addQuantity}
                  deleteQuantity={deleteQuantity}
                />
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={false}
        height={250}
        customStyles={styles.Rbsheet}>
        <View style={{padding: 10}}>
          <View style={{borderTopLeftRadius: 20}}>
            <Text style={styles.bsHeading}>Sort By</Text>
            <View style={styles.divider} />

            <View style={styles.ratioBtnContainer}>
              {[
                {title: 'Relevance (default)', id: '0'},

                {title: 'Price (low to high)', id: '1'},
                {title: 'Price (high to low)', id: '2'},
              ].map((data, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.radioBtnListRow}
                  onPress={() => setSelectedType(data.id)}>
                  <View style={styles.radioBtn}>
                    {data.id === selectedType && (
                      <View style={styles.selectedRadioBtn} />
                    )}
                  </View>
                  <Text style={styles.subHeading}>{data.title}</Text>
                </TouchableOpacity>
              ))}

              <TouchableOpacity
                style={{
                  backgroundColor: COLORS.PINK,
                  height: 48,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => applyFilter()}>
                <Text>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </RBSheet>

      <RBSheet
        ref={filterrefRBSheet}
        closeOnDragDown={true}
        closeOnPressMask={false}
        height={250}
        customStyles={styles.Rbsheet2}>
        <View style={{}}>
          <View style={{borderTopLeftRadius: 20}}>
            <Text style={styles.bsHeading}>Filter</Text>
            <View style={styles.divider} />
            <View style={styles.catContainer}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {[
                  {title: 'Brand', id: '0'},
                  {title: 'Type', id: '1'},
                ].map((item, i) =>
                  catId === item.id ? (
                    <TouchableOpacity
                      style={styles.filteractiveTab}
                      key={i}
                      // onPress={() => getProductListById(item.id)}
                    >
                      <View style={styles.borderLine} />
                      <Text style={styles.filteractiveTabTitle}>
                        {item.title}
                      </Text>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.filtertab}
                      key={i}
                      // onPress={() => getProductListById(item.id)}
                    >
                      <Text style={styles.filtertabTitle}>{item.title}</Text>
                    </TouchableOpacity>
                  ),
                )}

                <View style={styles.tabSpace} />
              </ScrollView>
            </View>
          </View>
        </View>
      </RBSheet>
    </View>
  );
}
