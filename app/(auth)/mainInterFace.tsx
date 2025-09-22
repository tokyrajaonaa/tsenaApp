import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

type Category = {
  name: string;
  products: { name: string; image: string; price: number }[];
};

export default function MainInterface() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories: Category[] = [
    {
      name: "Électroniques",
      products: [
        { name: "Téléphone", image: "https://i.pinimg.com/1200x/31/26/ac/3126ac739b77e8e71889624e89f4443f.jpg", price: 50000 },
        { name: "Ordinateur", image: "https://i.pinimg.com/1200x/82/e2/bd/82e2bd6dca1e2dcc65fecaa3dbebed22.jpg", price: 120000 },
        { name: "Écouteurs", image: "https://i.pinimg.com/736x/f3/c5/ed/f3c5ed7342f699159eefdcb4c00d0728.jpg", price: 15000 },
        { name: "Tablette", image: "https://via.placeholder.com/100?text=Tab", price: 80000 },
        { name: "Montre", image: "https://via.placeholder.com/100?text=Watch", price: 40000 },
        { name: "Appareil photo", image: "https://via.placeholder.com/100?text=Cam", price: 100000 },
        { name: "Caméra", image: "https://via.placeholder.com/100?text=Caméra", price: 90000 },
      ],
    },
    {
      name: "Vêtements",
      products: [
        { name: "T-shirt", image: "https://i.pinimg.com/1200x/17/51/f9/1751f9674ac68dcbcb1d96d9c86643fa.jpg", price: 10000 },
        { name: "Jean", image: "https://i.pinimg.com/1200x/aa/8f/a5/aa8fa5c17c6138b8a6f8eaf8c30a613b.jpg", price: 20000 },
        { name: "Chaussures", image: "https://i.pinimg.com/1200x/c2/96/28/c29628cadf4de88838c0474e15408749.jpg", price: 30000 },
        { name: "Veste", image: "https://via.placeholder.com/100?text=Jacket", price: 40000 },
        { name: "Robe", image: "https://via.placeholder.com/100?text=Robe", price: 35000 },
        { name: "Chapeau", image: "https://via.placeholder.com/100?text=Hat", price: 5000 },
        { name: "Casquette", image: "https://via.placeholder.com/100?text=Cap", price: 7000 },
      ],
    },
    {
      name: "Alimentation",
      products: [
        { name: "Riz", image: "https://i.pinimg.com/1200x/23/23/92/23239237226fbd64680d00c7b51947d4.jpg", price: 3000 },
        { name: "Pâtes", image: "https://i.pinimg.com/736x/40/5c/c8/405cc8ce79e68c0d5832cbcaf1be8af1.jpg", price: 4000 },
        { name: "Jus", image: "https://i.pinimg.com/736x/65/e1/2e/65e12ec75e23ce2ab37206d9a1001669.jpg", price: 5000 },
        { name: "Lait", image: "https://via.placeholder.com/100?text=Lait", price: 3500 },
        { name: "Fromage", image: "https://via.placeholder.com/100?text=Fromage", price: 8000 },
        { name: "Fruits", image: "https://via.placeholder.com/100?text=Fruits", price: 6000 },
        { name: "Légumes", image: "https://via.placeholder.com/100?text=Legumes", price: 4500 },
      ],
    },
    {
      name: "Maison",
      products: [
        { name: "Chaise", image: "https://i.pinimg.com/736x/1f/44/09/1f440918db8b9a2b2b03a448adac9ff5.jpg", price: 15000 },
        { name: "Table", image: "https://i.pinimg.com/474x/50/1a/3f/501a3f3598f1a47cebc27133441418c7.jpg", price: 30000 },
        { name: "Lampe", image: "https://i.pinimg.com/736x/15/cc/aa/15ccaacc59e60cbd204585acda858328.jpg", price: 12000 },
      ],
    },
    {
      name: "Beauté",
      products: [
        { name: "Parfum", image: "https://i.pinimg.com/1200x/a8/15/68/a815686ef149d3844cd36692e81da87a.jpg", price: 50000 },
        { name: "Crème", image: "https://i.pinimg.com/736x/34/a5/46/34a54609be09d2030b4443334975d02f.jpg", price: 15000 },
        { name: "Shampoing", image: "https://i.pinimg.com/736x/0d/38/07/0d38073f9892d543e49173e906f71816.jpg", price: 8000 },
      ],
    },
  ];

  // Filtrer les produits selon la recherche
  const filterProducts = (products: { name: string }[]) => {
    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Tsena</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="chatbubble-outline" size={26} color="#1c3c72" />
          </TouchableOpacity>
        </View>
      </View>

      {/* BARRE DE RECHERCHE AVEC PANIER */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="cart-outline" size={26} color="#1c3c72" />
        </TouchableOpacity>
      </View>

      {/* PRODUITS PAR CATÉGORIE */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {categories.map((cat, i) => (
          <View key={i} style={styles.categoryBlock}>
            <Text style={styles.categoryTitle}>{cat.name}</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.productsContainer}
            >
              {filterProducts(cat.products).slice(0, 6).map((product, j) => (
                <View key={j} style={styles.productCard}>
                  <Image source={{ uri: product.image }} style={styles.productImage} />
                  <TouchableOpacity style={styles.addIcon}>
                    <Ionicons name="add" size={18} color="#3498db" />
                  </TouchableOpacity>
                  <Text style={styles.productTitle}>{product.name}</Text>
                  <Text style={styles.productPrice}>{product.price} Ar</Text>
                  <TouchableOpacity style={styles.detailsBtn}>
                    <Text style={styles.detailsText}>Voir détails</Text>
                  </TouchableOpacity>
                </View>
              ))}
              {/* Voir plus comme produit */}
              <TouchableOpacity style={styles.seeMoreCard}>
                <Text style={styles.seeMoreCardText}>Voir plus</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        ))}
      </ScrollView>

      {/* NAVIGATION FLOTTANTE */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/(auth)/mainInterface")}>
          <Ionicons name="home-outline" size={24} color="#1c3c72" />
          <Text style={styles.navText}>Accueil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/commandes")}>
          <Ionicons name="cube-outline" size={24} color="#1c3c72" />
          <Text style={styles.navText}>Commandes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => router.push("/profil")}>
          <Ionicons name="person-outline" size={24} color="#1c3c72" />
          <Text style={styles.navText}>Profil</Text>
        </TouchableOpacity>
      </View>

      {/* BOUTON FLOTTANT PANIER BAS DROITE */}
      <TouchableOpacity style={styles.floatingBtn}>
        <Ionicons name="cart-outline" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f8" },

  // HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    elevation: 3,
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#1c3c72" },
  headerIcons: { flexDirection: "row" },
  iconBtn: { marginLeft: 15 },

  // BARRE DE RECHERCHE + PANIER
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 15,
    marginVertical: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    borderRadius: 20,
    elevation: 2,
    height: 40,
  },
  searchInput: { flex: 1, fontSize: 14 },

  // CATÉGORIE
  categoryBlock: { marginBottom: 20 },
  categoryTitle: { fontSize: 16, fontWeight: "bold", color: "#1c3c72", marginHorizontal: 15, marginBottom: 10 },

  // PRODUITS
  productsContainer: { paddingLeft: 10, alignItems: "center" },
  productCard: {
    width: 120,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    marginRight: 10,
    elevation: 2,
    alignItems: "center",
    position: "relative",
  },
  productImage: { width: 80, height: 80, borderRadius: 8, marginBottom: 6 },
  addIcon: { position: "absolute", top: 8, right: 8, backgroundColor: "#fff", borderRadius: 12, padding: 2 },
  productTitle: { fontSize: 14, fontWeight: "bold", color: "#333", textAlign: "center" },
  productPrice: { fontSize: 12, color: "#1c3c72", marginBottom: 6 },
  detailsBtn: {
    marginTop: 4,
    backgroundColor: "#3498db",
    borderRadius: 12,
    paddingVertical: 3,
    paddingHorizontal: 6,
  },
  detailsText: { color: "#fff", fontSize: 12, textAlign: "center" },

  seeMoreCard: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: "#e1e1e1",
    justifyContent: "center",
    alignItems: "center",
  },
  seeMoreCardText: { color: "#3498db", fontWeight: "bold", textAlign: "center" },

  // NAVIGATION FLOTTANTE
  navBar: {
    position: "absolute",
    bottom: 20,
    left: 50,
    right: 50,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  navItem: { alignItems: "center", flex: 1 },
  navText: { color: "#1c3c72", fontSize: 12, marginTop: 2, fontWeight: "600" },

  // BOUTON FLOTTANT BAS DROITE
  floatingBtn: {
    position: "absolute",
    bottom: 90, // plus haut que la navbar
    right: 20,
    backgroundColor: "#3498db",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
