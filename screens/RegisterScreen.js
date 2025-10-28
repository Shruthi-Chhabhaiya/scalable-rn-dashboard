import React, { useState } from "react";
import { View, TextInput, Text, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";

const BACKEND_URL = "http://10.164.196.36:5000";

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async () => {
    setError("");
    try {
      await axios.post(`${BACKEND_URL}/api/auth/register`, { username, password });
      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => { navigation.replace("Login"); }, 1200);
    } catch (err) {
      setError(err.response?.data?.error || "Register failed");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Sign Up</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <TextInput
        value={username}
        onChangeText={setUsername}
        placeholder="Username"
        style={styles.input}
        placeholderTextColor="#888"
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#888"
      />
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Back to login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "#f6f5f2", padding: 24 },
  heading: { fontSize: 28, fontWeight: "700", color: "#333", marginBottom: 36, textAlign: "center", fontFamily: "serif" },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginVertical: 10,
    fontSize: 16,
  },
  error: { color: "#cd2a2a", alignSelf: "center", marginBottom: 8, fontSize: 15 },
  success: { color: "#228B22", alignSelf: "center", marginBottom: 8, fontSize: 16 },
  button: {
    backgroundColor: "#22223b",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 12,
    shadowColor: "#22223b",
    shadowOpacity: 0.16,
    shadowOffset: { width: 0, height: 2 },
  },
  buttonText: { color: "#f6f5f2", textAlign: "center", fontSize: 18, fontWeight: "bold" },
  link: { color: "#4a4e69", fontSize: 16, marginTop: 24, textAlign: "center" },
});
