import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Title */}
        <Text style={styles.title}>📊 Counter App</Text>

        {/* Counter Display */}
        <View style={styles.display}>
          <Text style={styles.count}>{count}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonDec} onPress={() => setCount(count - 1)}>
            <Text style={styles.buttonText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonReset} onPress={() => setCount(0)}>
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonInc} onPress={() => setCount(count + 1)}>
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Styling
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f5f5f5" },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 40,
    color: "#333",
  },
  display: {
    backgroundColor: "#fff",
    padding: 40,
    borderRadius: 20,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  count: { fontSize: 50, fontWeight: "bold", color: "#222" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  buttonDec: {
    backgroundColor: "#f55",
    padding: 20,
    margin: 10,
    borderRadius: 15,
    minWidth: 80,
    alignItems: "center",
  },
  buttonInc: {
    backgroundColor: "#4CAF50",
    padding: 20,
    margin: 10,
    borderRadius: 15,
    minWidth: 80,
    alignItems: "center",
  },
  buttonReset: {
    backgroundColor: "#2196F3",
    padding: 20,
    margin: 10,
    borderRadius: 15,
    minWidth: 100,
    alignItems: "center",
  },
  buttonText: { fontSize: 20, fontWeight: "bold", color: "#fff" },
});
