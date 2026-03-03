import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { routes } from './routes';
import HomeScreen from '../screens/private/homescreen/HomeScreen';
import SingleDonationItem from '../screens/private/singleDonation/SingleDonationItem';
import Login from '../screens/auth/login/Login';
import Registration from '../screens/auth/registration/Registration';
import Payment from '../screens/private/payment/Payment';

const Stack = createNativeStackNavigator();

export function NonAuthenticated() {
  return (
    <Stack.Navigator initialRouteName={routes.login} screenOptions={{headerShown:false}}>
      <Stack.Screen name={routes.login} component={Login} />
      <Stack.Screen name={routes.registration} component={Registration} />
    </Stack.Navigator>
  );
};

export function Authenticated() {
  return (
    <Stack.Navigator initialRouteName={routes.home} screenOptions={{headerShown:false}}>
      <Stack.Screen name={routes.home} component={HomeScreen} />
       <Stack.Screen
        name={routes.singleDonationItem}
        component={SingleDonationItem}
      />
         <Stack.Screen
        name={routes.payment}
        component={Payment}
      />
    </Stack.Navigator>
  );
};
