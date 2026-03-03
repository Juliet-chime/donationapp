import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import LayoutWrapper from '../../../component/layout/LayoutWrapper'
import { NavigationProp, useNavigation } from '@react-navigation/native';
import BackButton from '../../../component/backbutton/BackButton';
import Header from '../../../component/header/Header';
import { useAppSelector } from '../../../redux/reduxHook';
import Button from '../../../component/inputs/Button';
import style from './style';

type DonationItem = {
  price?: number | string;
};

const Payment = () => {  
      const donationItemInformation = useAppSelector(
    state => state.donations.selectedDonationInformation,
  ) as DonationItem | null;
    const navigation = useNavigation<NavigationProp<any>>();
  return (
      <LayoutWrapper>
    <BackButton onPress={() => navigation.goBack()} />
         <ScrollView contentContainerStyle={style.paymentContainer}>
        <Header title={'Making Donation'} />
        <Text style={style.donationAmountDescription}>
          You are about to donate {donationItemInformation?.price}
        </Text>
        <View />
      </ScrollView>
       <View style={style.button}>
        <Button title={'Donate'} />
      </View>
      </LayoutWrapper>
  )
}

export default Payment