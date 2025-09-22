import { FontAwesome5, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");

const roles = [
  { id: "user", title: "Utilisateur", icon: <MaterialCommunityIcons name="account" size={40} color="#3498db" /> },
  { id: "vendor", title: "Fournisseur", icon: <FontAwesome5 name="store" size={40} color="#3498db" /> },
  { id: "delivery", title: "Livreur", icon: <Ionicons name="bicycle" size={40} color="#3498db" /> },
];

export default function Signup() {
  const router = useRouter();
  const animatedValues = roles.map(() => new Animated.Value(0));

  const animateBox = (index: number, callback?: () => void) => {
    Animated.sequence([
      Animated.spring(animatedValues[index], { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.spring(animatedValues[index], { toValue: 0, friction: 5, useNativeDriver: true }),
    ]).start(() => callback && callback());
  };

  const handleRoleSelect = (role: string, index: number) => {
    animateBox(index, () => {
      router.push({ pathname: "/(auth)/signupForm", params: { role } });
    });
  };

  return (
    <View style={styles.container}>
      {/* BACK BUTTON */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.push("/")}>
        <Ionicons name="arrow-back" size={28} color="#1c3c72" />
      </TouchableOpacity>

      <Text style={styles.title}>Choisissez votre rôle</Text>

      <View style={styles.boxContainer}>
        {roles.map((role, index) => {
          const scale = animatedValues[index].interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] });
          const rotateY = animatedValues[index].interpolate({ inputRange: [0, 1], outputRange: ["0deg", "15deg"] });
          const rotateX = animatedValues[index].interpolate({ inputRange: [0, 1], outputRange: ["0deg", "5deg"] });

          return (
            <Animated.View
              key={role.id}
              style={[
                styles.box,
                {
                  transform: [
                    { perspective: 1000 },
                    { rotateY },
                    { rotateX },
                    { scale },
                  ],
                  overflow: "hidden",
                },
              ]}
            >
              <TouchableOpacity
                style={styles.touchBox}
                activeOpacity={0.9}
                onPress={() => handleRoleSelect(role.id, index)}
              >
                {role.icon}
                <Text style={styles.boxText}>{role.title}</Text>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f0f4f8" },
  backBtn: { position: "absolute", top: 50, left: 20, padding: 10, zIndex: 10 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 30, color: "#1c3c72" },
  boxContainer: { flexDirection: "row", justifyContent: "space-between", width: width * 0.9 },
  box: {
    width: width / 3 - 20,
    height: width / 3 - 20,
    backgroundColor: "#fff",
    borderRadius: 15,
    marginHorizontal: 5,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  touchBox: { flex: 1, justifyContent: "center", alignItems: "center", width: "100%" },
  boxText: { color: "#3498db", fontWeight: "bold", fontSize: 16, textAlign: "center", marginTop: 10 },
});
