import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState, useEffect } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const slides = [
  { id: "1", title: "Découvre nos produits", description: "Explorez une large gamme d'articles.", image: require("../../assets/slide4.png") },
  { id: "2", title: "Ajoute au panier", description: "Ajoutez facilement vos produits favoris.", image: require("../../assets/slide5.png") },
  { id: "3", title: "Paiement sécurisé", description: "Effectuez vos paiements en toute sécurité.", image: require("../../assets/slide2.png") },
  { id: "4", title: "Suivi de commande", description: "Suivez vos commandes en temps réel.", image: require("../../assets/slide1.png") },
  { id: "5", title: "Marketplace locale", description: "Découvrez des vendeurs près de chez vous.", image: require("../../assets/slide6.png") },
  { id: "6", title: "Livraison prise en charge", description: "Recevez vos produits rapidement et facilement.", image: require("../../assets/slide3.png") },
];

export default function Onboarding() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide toutes les 3 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = (currentIndex + 1) % slides.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <LinearGradient colors={['#79a6d2', '#ffffff']} style={styles.container}>
      {/* TITRE TSENA */}
      <Text style={styles.appTitle}>Tsena</Text>

      {/* SLIDER */}
      <Animated.FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];
          const translateX = scrollX.interpolate({
            inputRange,
            outputRange: [width * 0.3, 0, -width * 0.3],
          });
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.5, 1, 0.5],
          });

          return (
            <Animated.View style={[styles.slide, { transform: [{ translateX }], opacity }]}>
              {/* IMAGE EN HAUT */}
              <Image source={item.image} style={styles.image} />

              {/* CONTENEUR TEXTE EN BAS */}
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </Animated.View>
          );
        }}
      />

      {/* INDICATEURS ANIMÉS */}
      <View style={styles.dots}>
        {slides.map((_, i) => {
          const dotOpacity = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });
          return <Animated.View key={i} style={[styles.dot, { opacity: dotOpacity }]} />;
        })}
      </View>

      {/* BOUTONS LOGIN / SIGNUP */}
      <View style={styles.footer}>
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => router.push("/(auth)/login")}
          >
            <Text style={styles.btnText}>Se connecter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnOutline}
            onPress={() => router.push("/(auth)/signup")}
          >
            <Text style={styles.btnOutlineText}>S’identifier</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  appTitle: { fontSize: 32, fontWeight: "bold", textAlign: "center", color: "#1c3c72", marginTop: 40 },
  slide: { width, flex: 1, alignItems: "center", justifyContent: "flex-end" },
  image: { width: "80%", height: height * 0.5, resizeMode: "contain", marginBottom: 20 },
  textContainer: { paddingHorizontal: 30, marginBottom: 20, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", color: "#333" },
  description: { fontSize: 16, textAlign: "center", marginTop: 8, color: "#555" },
  dots: { flexDirection: "row", justifyContent: "center", marginVertical: 15 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#3498db", margin: 5 },
  footer: { paddingHorizontal: 20, paddingBottom: 30 },
  btnRow: { flexDirection: "row", justifyContent: "space-between" },
  btn: { flex: 1, backgroundColor: "#3498db", padding: 15, borderRadius: 25, alignItems: "center", marginRight: 5 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  btnOutline: { flex: 1, borderWidth: 2, borderColor: "#3498db", padding: 15, borderRadius: 25, alignItems: "center", marginLeft: 5 },
  btnOutlineText: { color: "#3498db", fontSize: 16, fontWeight: "bold" },
});
