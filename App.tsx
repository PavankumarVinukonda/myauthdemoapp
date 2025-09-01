import React, { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from './src/store/store';
import { store, RootState } from './src/store/store';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { loadToken, logout } from './src/store/authActions';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import OrderHistory from './src/screens/orderHistory'
import ScrollViewExample from './src/screens/scrollView'
import TouchableOpacityExample from './src/screens/touchable'


const Stack = createNativeStackNavigator();

function AppNavigator() {
 const dispatch: AppDispatch = useDispatch();
  const { token, isLoading } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(loadToken());
  }, []);

  if (isLoading) return null;

  return (
    <NavigationContainer>
      {token ? (
        //  <AuthenticatedLayout title='' >
        <Stack.Navigator screenOptions={{ headerShown: false }} >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="orders" component={OrderHistory} />
          <Stack.Screen   name='scroll' component={ScrollViewExample}  />
          <Stack.Screen name='touch' component={TouchableOpacityExample} />
        </Stack.Navigator>
        //  </AuthenticatedLayout>
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }} >
          <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}