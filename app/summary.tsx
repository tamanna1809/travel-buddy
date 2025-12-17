import { View, Text, StyleSheet } from "react-native";
import { useContext } from "react";
import { TripContext } from "../context/TripContext";
import colors from "../constants/colors";
import { useRoute } from "@react-navigation/native";

export default function Summary() {
  const { trips } = useContext(TripContext);
  const route = useRoute<any>();
  const trip = trips.find(t => t.id === route.params.tripId);

  if (!trip) return null;

  const total = trip.expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{trip.name}</Text>
      <Text>{trip.startDate} → {trip.endDate}</Text>
      <Text style={styles.item}>Activities: {trip.itinerary.length}</Text>
      <Text style={styles.item}>Photos: {trip.images.length}</Text>
      <Text style={styles.item}>Total Expense: ₹{total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  item: { fontSize: 16, marginTop: 6 },
});
