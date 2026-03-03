import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LayoutWrapper from '../../../component/layout/LayoutWrapper';
import Header from '../../../component/header/Header';
import HeaderComponent from '../../../component/header/HeaderComponent';
import Button from '../../../component/inputs/Button';
import Badge from '../../../component/badge/Badge';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faMugSaucer } from '@fortawesome/free-solid-svg-icons/faMugSaucer';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import Search from '../../../component/search/Search';
import SingleDonationItem from '../../../component/singleDonationItem/SingleDonationItem';
import { useAppDispatch, useAppSelector } from '../../../redux/reduxHook';
import { styles } from './style';
import Tab from '../../../component/tab/Tab';
import { updateSelectedCategoryId } from '../../../redux/reducers/Categories';
import { categoryType } from '../../../data/categoryList';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { updateSelectedDonationId } from '../../../redux/reducers/donation';
import { routes } from '../../../navigation/routes';
import { resetToInitialState } from '../../../redux/reducers/User';
import { logOut } from '../../../api/user';

const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.user);
  const categories = useAppSelector(state => state.categories);
  const donations = useAppSelector(state => state.donations);


  // dispatch(resetToInitialState())
  const navigation = useNavigation<NavigationProp<any>>()

type DonationItemType = {
  name: string;
  description: string;
  image: string;
  donationItemId: number;
  categoryIds: number[];
  price: string;
};

const [donationItems, setDonationItems] = useState<DonationItemType[]>([]);
  const [categoryPage, setCategoryPage] = useState(1);
  const [categoryList, setCategoryList] = useState<categoryType[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const categoryPageSize = 4;

  useEffect(() => {
    setIsLoadingCategories(true);
    setCategoryList(
      pagination(categories.categories, categoryPage, categoryPageSize),
    );
    setCategoryPage(prev => prev + 1);
    setIsLoadingCategories(false);
  }, []);

    useEffect(() => {
    const items = donations.items.filter(value =>
      value.categoryIds.includes(categories.selectedCategoryId),
    );
    setDonationItems(items);
  }, [categories.selectedCategoryId]);

  const pagination = (items:any, pageNumber:number, pageSize:number) => {
    const startIndex = (pageNumber - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    if (startIndex >= items.length) {
      return [];
    }
    return items.slice(startIndex, endIndex);
  };

  return (
    <LayoutWrapper>
      <ScrollView
        style={styles.headerContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerWrapper}>
          <View>
            <Text style={styles.helloText}>Hello,</Text>
            <Header
              title={`${user?.displayName} 👋 `}
            />
          </View>
          <View>
            <Image
              source={require('../../../assests/image/mask.png')}
              style={styles.imageStyle}
              resizeMode={'contain'}
            />
             <Pressable
              onPress={async () => {
                dispatch(resetToInitialState());
                await logOut();
              }}>
              <Header type={3} title={'Logout'} color={'#156CF7'} />
            </Pressable>
          </View>
        </View>
        <View style={styles.searchContainer}>
          <Search />
        </View>
        <Pressable>
          <Image
            style={styles.highlightedImage}
            source={require('../../../assests/image/highlightedimage.png')}
            resizeMode={'cover'}
          />
        </Pressable>

        <View style={styles.categoryHeader}>
          <Header title={'Select Category'} type={2} />
        </View>

        <View>
          <FlatList

  onEndReachedThreshold={0.5}
            onEndReached={() => {
              if (isLoadingCategories) {
                return;
              }
              console.log(
                'User has reached the end and we are getting more data for page number ',
                categoryPage,
              );
              setIsLoadingCategories(true);
              let newData = pagination(
                categories.categories,
                categoryPage,
                categoryPageSize,
              );
              if (newData.length > 0) {
                setCategoryList(prevState => [...prevState, ...newData]);
                setCategoryPage(prevState => prevState + 1);
              }
              setIsLoadingCategories(false);
            }}


            horizontal={true}
            showsHorizontalScrollIndicator={false}
            data={categoryList}
            renderItem={({ item }) => (
              <View style={styles.categoryItem} key={item.categoryId}>
                <Tab
                  tabId={item.categoryId}
                  onPress={value => dispatch(updateSelectedCategoryId(value))}
                  title={item.name}
                  isInactive={item.categoryId !== categories.selectedCategoryId}
                />
              </View>
            )}
          />
        </View>

        {donationItems.length > 0 && (
          <View style={styles.donationItemsContainer}>
           {donationItems.map(value => {
              const categoryInformation = categories.categories.find(
                val => val.categoryId === categories.selectedCategoryId,
              );
              return (
                <View
                  key={value.donationItemId}
                  style={styles.singleDonationItem}>
                  <SingleDonationItem
                    onPress={selectedDonationId => {
                      dispatch(updateSelectedDonationId(selectedDonationId));
                      navigation.navigate(routes.singleDonationItem, {
                        categoryInformation,
                      });
                    }}
                    donationItemId={value.donationItemId}
                    uri={value.image}
                    donationTitle={value.name}
                    badgeTitle={categoryInformation?.name}
                    price={parseFloat(value.price)}
                  />
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: 24,
        }}>
        <SingleDonationItem
          uri={
            'https://img.pixers.pics/pho_wat(s3:700/FO/44/24/64/31/700_FO44246431_ab024cd8251bff09ce9ae6ecd05ec4a8.jpg,525,700,cms:2018/10/5bd1b6b8d04b8_220x50-watermark.png,over,305,650,jpg)/stickers-cactus-cartoon-illustration.jpg.jpg'
          }
          badgeTitle={'Environment'}
          donationTitle={'Tree Cactus'}
          price={44}
        />
        <SingleDonationItem
          uri={
            'https://img.pixers.pics/pho_wat(s3:700/FO/44/24/64/31/700_FO44246431_ab024cd8251bff09ce9ae6ecd05ec4a8.jpg,525,700,cms:2018/10/5bd1b6b8d04b8_220x50-watermark.png,over,305,650,jpg)/stickers-cactus-cartoon-illustration.jpg.jpg'
          }
          badgeTitle={'Environment'}
          donationTitle={'Tree Cactus'}
          price={44}
        />
      </View> */}
    </LayoutWrapper>
  );
};

export default HomeScreen;
