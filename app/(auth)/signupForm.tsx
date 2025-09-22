import { Ionicons } from "@expo/vector-icons"; // <-- Import icône
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

export default function SignupForm() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const role = params.role as string; // "user" | "vendor" | "delivery"

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Champs spécifiques
  const [companyName, setCompanyName] = useState(""); // pour fournisseur
  const [vehicleNumber, setVehicleNumber] = useState(""); // pour livreur

  const handleSignup = () => {
    console.log(
      "Role:", role,
      "Name:", name,
      "Email:", email,
      "Password:", password,
      "Company:", companyName,
      "Vehicle:", vehicleNumber
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      {/* BACK BUTTON */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="#1c3c72" />
      </TouchableOpacity>

      <Text style={styles.title}>
        {role === "user" ? "Inscription Utilisateur" : role === "vendor" ? "Inscription Fournisseur" : "Inscription Livreur"}
      </Text>

      <TextInput style={styles.input} placeholder="Nom complet" value={name} onChangeText={setName} />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput style={styles.input} placeholder="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry />

      {role === "vendor" && (
        <TextInput style={styles.input} placeholder="Nom de l'entreprise" value={companyName} onChangeText={setCompanyName} />
      )}

      {role === "delivery" && (
        <TextInput style={styles.input} placeholder="Numéro du véhicule" value={vehicleNumber} onChangeText={setVehicleNumber} />
      )}

      <TouchableOpacity style={styles.btn} onPress={handleSignup}>
        <Text style={styles.btnText}>S’inscrire</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f0f4f8" },
  backBtn: { position: "absolute", top: 50, left: 20, padding: 10, zIndex: 10 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 30, textAlign: "center", color: "#1c3c72" },
  input: { backgroundColor: "#fff", padding: 15, borderRadius: 25, marginBottom: 15, borderWidth: 1, borderColor: "#ccc" },
  btn: { backgroundColor: "#3498db", padding: 15, borderRadius: 25, alignItems: "center", marginTop: 10 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
