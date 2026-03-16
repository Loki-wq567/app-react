import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Favorites</Text>

      <View style={styles.card}>
        <Text style={styles.food}>Leche de Tigre</Text>
        <Text style={styles.price}>$8.90</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.food}>Arroz con Mariscos</Text>
        <Text style={styles.price}>$15.00</Text>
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
  card: {
    backgroundColor: "#1A2B1E",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  food: {
    color: "white",
  },
  price: {
    color: "#7CFF00",
  },
});