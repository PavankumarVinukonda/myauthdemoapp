import React, { ReactNode } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authActions';
import { AppDispatch } from '../store/store';

type Props = { children: ReactNode; title?: string };

export default function AuthenticatedLayout({ children, title }: Props) {
  const dispatch:AppDispatch = useDispatch();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title || 'App Header'}</Text>
        <TouchableOpacity onPress={() => dispatch(logout())} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>{children}</View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 Your App Name</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    height: 60,
    backgroundColor: '#2196F3',
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 20, color: 'white', fontWeight: 'bold' },
  logoutButton: { padding: 8, backgroundColor: '#f44336', borderRadius: 5 },
  logoutText: { color: 'white', fontWeight: '600' },
  content: { flex: 1, backgroundColor: '#f2f2f2', padding: 15 },
  footer: { height: 40, backgroundColor: '#ddd', justifyContent: 'center', alignItems: 'center' },
  footerText: { color: '#444' },
});
