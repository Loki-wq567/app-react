import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Image
        source={{ uri: "https://i.pravatar.cc/150" }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Alex Johnson</Text>
      <Text style={styles.email}>alex@email.com</Text>

      <View style={styles.stats}>
        <Text style={styles.stat}>Orders: 42</Text>
        <Text style={styles.stat}>Credits: $12.50</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0E1A12",
    alignItems: "center",
    paddingTop: 40,
  },
  title: {
    color: "white",
    fontSize: 22,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginTop: 20,
  },
  name: {
    color: "white",
    fontSize: 18,
    marginTop: 10,
  },
  email: {
    color: "gray",
  },
  stats: {
    flexDirection: "row",
    marginTop: 20,
  },
  stat: {
    color: "#7CFF00",
    marginHorizontal: 10,
  },
});