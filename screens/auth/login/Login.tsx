import { View, Text, ScrollView, Pressable } from 'react-native';
import React, { useState } from 'react';
import { style } from './style';
import Input from '../../../component/inputs/Inputs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '../../../component/header/Header';
import Button from '../../../component/inputs/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { routes } from '../../../navigation/routes';
import AuthWrapper from '../AuthWrapper';
import { loginUser } from '../../../api/user';
import { useAppDispatch } from '../../../redux/reduxHook';
import { logIn } from '../../../redux/reducers/User';

const Login = () => {
  const { top } = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp<any>>();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
   const [loading, setLoading] = useState(false);
  return (
    <AuthWrapper>
      {/* <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[style.loginWrapper,{paddingTop:top}]}> */}
      <View>
        <Header type={1} title={'Welcome Back'} />
      </View>
      {error ? <Text style={style.error}>{error}</Text>:null}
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
            onPress={async () => {
              setLoading(true)
              setError('')
              let user = await loginUser({email, password});
                   setLoading(false)
              if (!user || !user.status) {
                setError(user?.error || 'Login failed');
              } else {
                setError('');
                console.log(user,'useee')
                dispatch(logIn(user.data));
                navigation.navigate(routes.home);
              }
            }}
            title={'Login'}
            loading={loading}
            isDisabled={email.length < 5 || password.length < 8}
          />
      <Pressable
        style={style.registrationButton}
        onPress={() => navigation.navigate(routes.registration)}
      >
        <Header color={'#156CF7'} type={3} title={"Don't have an account?"} />
      </Pressable>
      {/* </ScrollView> */}
    </AuthWrapper>
  );
};

export default Login;
