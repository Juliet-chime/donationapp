import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react'
import { useAppSelector } from '../../../redux/reduxHook';
import LayoutWrapper from '../../../component/layout/LayoutWrapper';
import BackButton from '../../../component/backbutton/BackButton';
import { NavigationProp, RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import style from './style';
import Badge from '../../../component/badge/Badge';
import Header from '../../../component/header/Header';
import Button from '../../../component/inputs/Button';
import { routes } from '../../../navigation/routes';

type DonationItem = {
  image: string;
  name: string;
  description: string;
  // add other properties as needed
};

type RootState = {
  donations: {
    selectedDonationInformation: DonationItem | null;
    // other properties
  };
  // other slices
};

const SingleDonationItem = () => {
  const donationItemInformation = useAppSelector(
    (state: RootState) => state.donations.selectedDonationInformation,
  );
  const navigation = useNavigation<NavigationProp<any>>();
  const route = useRoute<RouteProp<any>>();
  const categoryInformation = route.params?.categoryInformation;
  return (
    <LayoutWrapper>
      <ScrollView showsVerticalScrollIndicator={false} style={style.container}>
        <BackButton onPress={() => navigation.goBack()} />

             <Image
        source={{uri: donationItemInformation?.image}}
          style={style.image}
        />
        <View style={style.badge}>
          <Badge title={categoryInformation.name} />
        </View>
        <Header type={1} title={donationItemInformation?.name} />
        <Text style={style.description}>
          {donationItemInformation?.description}
          {donationItemInformation?.description}
          {donationItemInformation?.description}
          {donationItemInformation?.description}
          {donationItemInformation?.description}
          {donationItemInformation?.description}
          {donationItemInformation?.description}
        </Text>
      </ScrollView>
        <View style={style.button}>
        <Button title={'Donate'} onPress={() => navigation.navigate(routes.payment)} />
      </View>
    </LayoutWrapper>
  )
}

export default SingleDonationItem