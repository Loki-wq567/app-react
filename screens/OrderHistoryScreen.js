import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OrderHistoryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order History</Text>

      <View style={styles.order}>
        <Text style={styles.id}>Order #8975</Text>
        <Text style={styles.status}>Delivered</Text>
      </View>

      <View style={styles.order}>
        <Text style={styles.id}>Order #7146</Text>
        <Text style={styles.status}>On the way</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0E1A12",
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 22,
  },
  order: {
    backgroundColor: "#1A2B1E",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  id: {
    color: "white",
  },
  status: {
    color: "#7CFF00",
  },
});