import React from 'react';
import { View, Text, Button,StyleSheet } from 'react-native';
import AuthenticatedLayout from '../layout/authLayout';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
export default function HomeScreen({ navigation }: any) {
  return (
        <SafeAreaProvider>
      <SafeAreaView >
        <AuthenticatedLayout title="Home">
    <View style={{flex:1,justifyContent:'center',alignItems:'center',gap:10}}>
      <Text>Home (Authenticated)</Text>
       <View style={styles.buttonContainer}>
      <Button
     
      title="Go to Profile" onPress={() => navigation.navigate('Profile')} />
      </View>
        <Button title='scroll'  onPress={() => navigation.navigate('scroll')} />
           <Button title='touch'  onPress={() => navigation.navigate('touch')} />
    </View>
        </AuthenticatedLayout>
        </SafeAreaView>
        </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 6,
    overflow: "hidden", // ensures rounded corners
  },
});
