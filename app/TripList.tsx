import { View, Text, FlatList, Pressable, StyleSheet, SafeAreaView } from "react-native";
import { useContext } from "react";
import { TripContext, Trip } from "../context/TripContext";
import colors from "../constants/colors";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function TripList() {
  const { trips } = useContext(TripContext);
  const navigation = useNavigation<any>();

  const navigateTo = (trip: Trip, screen: string) => {
    navigation.navigate(screen, { tripId: trip.id });
  };

  if (trips.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Ionicons name="airplane" size={80} color={colors.primary} style={{ marginBottom: 20 }} />
        <Text style={styles.title}>No trips yet</Text>
        <Text style={styles.subtitle}>Start planning your next adventure!</Text>
        <Pressable
          style={styles.primaryBtn}
          onPress={() => navigation.navigate("CreateTrip")}
        >
          <Text style={styles.primaryBtnText}>Create New Trip</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.tripCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.tripName}>{item.name}</Text>
                <Text style={styles.tripDates}>
                  {item.startDate} → {item.endDate}
                </Text>
              </View>
              <Ionicons name="map-outline" size={24} color={colors.primary} />
            </View>

            <View style={styles.separator} />

            <View style={styles.buttonsRow}>
              <Pressable style={styles.actionBtn} onPress={() => navigateTo(item, "Planner")}>
                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                <Text style={styles.actionText}>Plan</Text>
              </Pressable>
              <Pressable style={styles.actionBtn} onPress={() => navigateTo(item, "Expenses")}>
                <Ionicons name="cash-outline" size={20} color={colors.primary} />
                <Text style={styles.actionText}>Costs</Text>
              </Pressable>
              <Pressable style={styles.actionBtn} onPress={() => navigateTo(item, "Gallery")}>
                <Ionicons name="images-outline" size={20} color={colors.primary} />
                <Text style={styles.actionText}>Photos</Text>
              </Pressable>
              <Pressable style={styles.actionBtn} onPress={() => navigateTo(item, "Summary")}>
                <Ionicons name="stats-chart-outline" size={20} color={colors.primary} />
                <Text style={styles.actionText}>Stats</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      <View style={styles.floatingBtnContainer}>
        <Pressable
          style={styles.floatingBtn}
          onPress={() => navigation.navigate("CreateTrip")}
        >
          <Ionicons name="add" size={30} color="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: colors.text, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.subtext, marginBottom: 24, textAlign: "center" },
  primaryBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 50,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  tripCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 },
  tripName: { fontSize: 20, fontWeight: "bold", color: colors.text, marginBottom: 4 },
  tripDates: { color: colors.subtext, fontSize: 14 },
  separator: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  buttonsRow: { flexDirection: "row", justifyContent: "space-between" },
  actionBtn: { alignItems: "center", padding: 4 },
  actionText: { marginTop: 4, fontSize: 12, color: colors.text, fontWeight: "500" },
  floatingBtnContainer: { position: "absolute", bottom: 24, right: 24 },
  floatingBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
});
