import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

const ScrollViewExample = () => {
  return (
    <ScrollView   style={styles.container}>
      {/* Example items */}
      {Array.from({ length: 20 }).map((_, index) => (
        <View key={index} style={styles.box}>
          <Text style={styles.text}>Item {index + 1}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
  },
  box: {
    backgroundColor: "#4CAF50",
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  text: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
});

export default ScrollViewExample;
