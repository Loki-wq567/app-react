import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function DetailScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d" }}
        style={styles.image}
      />

      <Text style={styles.title}>Ceviche Clásico</Text>
      <Text style={styles.price}>$18.50</Text>

      <Text style={styles.desc}>
        Fresh fish marinated in lime juice with onions and chili.
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add to Cart</Text>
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
  image: {
    width: "100%",
    height: 250,
    borderRadius: 15,
  },
  title: {
    color: "white",
    fontSize: 22,
    marginTop: 15,
  },
  price: {
    color: "#7CFF00",
    fontSize: 18,
  },
  desc: {
    color: "gray",
    marginTop: 10,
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