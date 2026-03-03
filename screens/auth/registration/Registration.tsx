import { View, Text, ScrollView, Pressable } from 'react-native';
import React, { useState } from 'react';
import Input from '../../../component/inputs/Inputs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../../../component/header/Header';
import Button from '../../../component/inputs/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { routes } from '../../../navigation/routes';
import AuthWrapper from '../AuthWrapper';
import BackButton from '../../../component/backbutton/BackButton';
import { style } from './style';
import { createUser } from '../../../api/user';

const Registration = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp<any>>();

  const [email, setEmail] = useState('');
   const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

  const handleUserRegistration = async() =>{
       setError('')
    setLoading(true)
   const user = await createUser({email,password,fullName})
   console.log(user)
   setLoading(false)
   if(user && 'error' in user){
    setError(user.error)
   }else if(user){
    setSuccess('')
     setSuccess('You have successfully registered');
    setTimeout(() => navigation.goBack(), 3000);
   }
  }
  return (
   <View style={[style.container,{paddingTop:top}]}>
<View style={style.backButtonWrapper}>
        <BackButton onPress={()=>navigation.goBack()}/>
</View>
     <AuthWrapper>
      <View>
        <Header type={1} title={'Hello and Welcome !'} />
      </View>
       {error? <Text style={style.error}>{error}</Text>:null}
        {success ? <Text style={style.success}>{success}</Text>:null}
       <Input
        label={'Full Name'}
        placeholder={'Enter your full name...'}
        onChangeText={value => setFullName(value)}
      />
      <Input
        keyboardType={'email-address'}
        label={'Email'}
        placeholder={'Enter your email...'}
        onChangeText={value => setEmail(value)}
      />
      <Input
        secureTextEntry={true}
        label={'Password'}
        placeholder={'******'}
        onChangeText={value => setPassword(value)}
      />
      <Button 
      loading={loading}
       isDisabled={
              loading||fullName.length <= 2 || email.length <= 5 || password.length < 8
            }
      title={'Register'} onPress={handleUserRegistration} />
    </AuthWrapper>
   </View>
  );
};

export default Registration;
