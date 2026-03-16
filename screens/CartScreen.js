import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function CartScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      <View style={styles.item}>
        <Text style={styles.itemText}>Ceviche Mixto</Text>
        <Text style={styles.price}>$18.50</Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.itemText}>Arroz con Mariscos</Text>
        <Text style={styles.price}>$22.00</Text>
      </View>

      <View style={styles.summary}>
        <Text>Subtotal: $40.50</Text>
        <Text>Delivery: $5.00</Text>
        <Text style={styles.total}>Total: $45.50</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Proceed to Checkout</Text>
      </TouchableOpacity>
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
    marginBottom: 20,
  },
  item: {
    backgroundColor: "#1A2B1E",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemText: {
    color: "white",
    fontSize: 16,
  },
  price: {
    color: "#7CFF00",
  },
  summary: {
    marginTop: 20,
  },
  total: {
    color: "#7CFF00",
    fontSize: 18,
  },
  button: {
    backgroundColor: "#7CFF00",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "bold",
  },
});