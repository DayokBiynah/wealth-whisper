import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button, ScrollView, Alert } from "react-native";
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [cash, setCash] = useState("");
  const [stocks, setStocks] = useState("");
  const [crypto, setCrypto] = useState("");
  const [risk, setRisk] = useState("medium");
  const [recommendation, setRecommendation] = useState(null);

  const handleGetRecommendation = async () => {
    if (!cash || !stocks || !crypto) {
      Alert.alert("Please fill in all fields");
      return;
    }

    try {
      const response = await fetch("https://alaya-stereophonic-nga.ngrok-free.dev/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cash: Number(cash),
          assets: {
            stocks: Number(stocks),
            crypto: Number(crypto),
          },
          risk_level: risk,
        }),
      });

      if (!response.ok) {
        throw new Error("Backend returned an error");
      }

      const data = await response.json();
      setRecommendation(data);

    } catch (error) {
      Alert.alert("Error connecting to backend", error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Wealth Whisper</Text>

      <Text>Cash:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={cash}
        onChangeText={setCash}
      />

      <Text>Stocks:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={stocks}
        onChangeText={setStocks}
      />

      <Text>Crypto:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={crypto}
        onChangeText={setCrypto}
      />

      <Text>Risk Level:</Text>
      <Picker
        selectedValue={risk}
        onValueChange={(value) => setRisk(value)}
        style={{ marginBottom: 20 }}
      >
        <Picker.Item label="Low" value="low" />
        <Picker.Item label="Medium" value="medium" />
        <Picker.Item label="High" value="high" />
      </Picker>

      <Button title="Get Recommendation" onPress={handleGetRecommendation} />

      {recommendation && (
        <View style={styles.result}>
          <Text style={styles.resultTitle}>Recommendation:</Text>
          {Object.entries(recommendation.allocation).map(([key, value]) => (
            <Text key={key}>{key}: {value}%</Text>
          ))}
          <Text style={{ marginTop: 10 }}><Text style={{ fontWeight: "bold" }}>Why this recommendation?</Text> {recommendation.explanation}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 15,
    borderRadius: 5,
  },
  picker: {
    marginBottom: 20,
  },
  result: {
    marginTop: 30,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    backgroundColor: "#f9f9f9",
  },
  resultTitle: {
    fontWeight: "bold",
    marginBottom: 10,
    fontSize: 18,
  },
});