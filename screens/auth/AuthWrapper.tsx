import { View, Text } from 'react-native'
import React from 'react'
import { style } from './style'

export default function AuthWrapper({children}:{children?:React.ReactNode}) {
  return (
    <View style={style.loginContainer}>
        {children}
    </View>
  )
}