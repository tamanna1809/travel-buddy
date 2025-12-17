import { View, Image, Pressable, FlatList, StyleSheet, Text, SafeAreaView, Alert, Dimensions } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useContext } from "react";
import { TripContext } from "../context/TripContext";
import colors from "../constants/colors";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const COLUMN_COUNT = 2;
const IMAGE_SIZE = (width - 48) / COLUMN_COUNT;

export default function Gallery() {
  const { trips, updateTrip } = useContext(TripContext);
  const navigation = useNavigation();
  const route = useRoute<any>();
  const trip = trips.find(t => t.id === route.params.tripId);

  if (!trip) return null;

  const addPhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== "granted") {
      Alert.alert("Permission Denied", "We need access to your photos to add memories.");
      return;
    }

    const res = await ImagePicker.launchImageLibraryAsync({ 
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
      allowsEditing: true, 
    });
    
    if (!res.canceled && res.assets && res.assets[0]) {
      updateTrip(trip.id, { ...trip, images: [...trip.images, res.assets[0].uri] });
    }
  };

  const confirmDelete = (uri: string) => {
    Alert.alert(
      "Delete Photo",
      "Are you sure you want to remove this photo?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deletePhoto(uri) },
      ]
    );
  };

  const deletePhoto = (uri: string) => {
    updateTrip(trip.id, { ...trip, images: trip.images.filter(i => i !== uri) });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Gallery</Text>
      </View>

      <FlatList
        data={trip.images}
        keyExtractor={i => i}
        numColumns={COLUMN_COUNT}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => (
          <View style={styles.imageContainer}>
            <Image source={{ uri: item }} style={styles.img} />
            <Pressable style={styles.deleteBtn} onPress={() => confirmDelete(item)}>
              <Ionicons name="trash-outline" size={20} color="#fff" />
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="images-outline" size={64} color={colors.subtext} />
            <Text style={styles.emptyText}>No photos yet.</Text>
            <Text style={styles.emptySubText}>Capture memories and add them here!</Text>
          </View>
        }
      />

      <View style={styles.fabContainer}>
        <Pressable style={styles.fab} onPress={addPhoto}>
          <Ionicons name="camera" size={30} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, flexDirection: "row", alignItems: "center", backgroundColor: colors.bg },
  backBtn: { padding: 8, marginRight: 8 },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: colors.text },
  
  grid: { padding: 16, paddingBottom: 100 },
  imageContainer: {
    marginBottom: 16,
    marginRight: 16,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: colors.card,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  img: { width: IMAGE_SIZE, height: IMAGE_SIZE, resizeMode: "cover" },
  deleteBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 8,
    borderRadius: 20,
  },
  
  emptyState: { alignItems: "center", justifyContent: "center", padding: 40, marginTop: 40 },
  emptyText: { color: colors.text, fontSize: 18, fontWeight: "bold", marginTop: 16 },
  emptySubText: { color: colors.subtext, marginTop: 8, textAlign: "center" },

  fabContainer: { position: "absolute", bottom: 32, right: 32 },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
});
