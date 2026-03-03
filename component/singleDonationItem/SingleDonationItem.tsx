import React from 'react';
import { Image, Pressable, View } from 'react-native';
import style from './style';
import Badge from '../badge/Badge';
import Header from '../header/Header';

interface SingleDonationProps {
  badgeTitle?: string;
  donationTitle?: string;
  uri?: any;
  price?: number;
  onPress?:(id?:number)=>void;
  donationItemId?:number
}

const SingleDonationItem = ({
  badgeTitle,
  donationTitle,
  uri,
  price,
  onPress=()=>{},
  donationItemId
}: SingleDonationProps) => {
  return (
   <Pressable  
   onPress={() => {
      onPress(donationItemId);
      }}>
      <View>
        <View style={style.badge}>
          <Badge title={badgeTitle} />
        </View>
        <Image
          resizeMode={'cover'}
          source={{uri: uri}}
          style={style.image}
        />
      </View>
      <View style={style.donationInformation}>
        <Header title={donationTitle} type={3} color={'#0A043C'} />
        <View style={style.price}>
          <Header
            title={'$' + price?.toFixed(2)}
            type={3}
            color={'#156CF7'}
          />
        </View>
      </View>
    </Pressable>
  );
};

export default SingleDonationItem;
