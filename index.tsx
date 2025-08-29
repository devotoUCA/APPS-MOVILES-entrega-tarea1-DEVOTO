import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CardProps = {
  text: string;
};

const Card: React.FC<CardProps> = ({ text }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: isActive ? "#1e3d4e" : "#7a7a7a" },
      ]}
      onPress={() => setIsActive(!isActive)}
    >
      <Text
        style={[
          styles.cardText,
          { color: isActive ? "#fff" : "#ddd" },
        ]}
      >
        {text}
      </Text>
    </Pressable>
  );
};

export default function App() {
  return (
    <View style={styles.container}>
      <Card text="Tarjeta 1" />
      <Card text="Tarjeta 2" />
      <Card text="Tarjeta 3" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#f2f2f2",
  },
  card: {
    width: "80%",
    height: 80,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
  },
});
