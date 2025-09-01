import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppDispatch } from './store';
import { setToken, startLoading } from './authSlice';

export const loadToken = () => async (dispatch: AppDispatch) => {
  dispatch(startLoading());
  const token = await AsyncStorage.getItem('token');
  dispatch(setToken(token));
};

export const login = (token: string) => async (dispatch: AppDispatch) => {
  await AsyncStorage.setItem('token', token);
  dispatch(setToken(token));
};

export const logout = () => async (dispatch: AppDispatch) => {
  await AsyncStorage.removeItem('token');
  dispatch(setToken(null));
};