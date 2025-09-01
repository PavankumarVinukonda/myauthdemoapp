import React from 'react';
import { View, Text, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authActions';
import { AppDispatch } from '../store/store';
import AuthenticatedLayout from '../layout/authLayout';

export default function ProfileScreen( {navigation }: any) {
  const dispatch:AppDispatch = useDispatch();
  return (
        <AuthenticatedLayout title="Profile">
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Profile Page</Text>
      <Button title="Logout" onPress={() => dispatch(logout())} />
          <Button title="Go to Orders" onPress={() => navigation.navigate('orders')} />
    </View>
    </AuthenticatedLayout>
  );
}