import { View, Text, TextInput, Pressable, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Modal } from "react-native";
import { useContext, useState } from "react";
import { TripContext } from "../context/TripContext";
import colors from "../constants/colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRoute, useNavigation } from "@react-navigation/native";
import { v4 as uuidv4 } from "uuid";
import { Ionicons } from "@expo/vector-icons";

export default function Planner() {
  const { trips, updateTrip } = useContext(TripContext);
  const navigation = useNavigation();
  const route = useRoute<any>();
  const trip = trips.find(t => t.id === route.params.tripId);

  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [picker, setPicker] = useState<"date" | "time" | null>(null);

  if (!trip) return null;

  const addActivity = () => {
    if (!text.trim() || !date) return;

    const updatedTrip = {
      ...trip,
      itinerary: [
        ...trip.itinerary,
        { id: uuidv4(), text, date, time },
      ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    };

    updateTrip(trip.id, updatedTrip);
    setText(""); setDate(""); setTime("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Itinerary</Text>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0} // Adjust if header overlaps, but normally inside SafeAreaView + Header, offset might be needed if header is absolute. Here header is flex.
      >
        <FlatList
          data={trip.itinerary}
          keyExtractor={i => i.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 200 }}
          renderItem={({ item }) => (
            <View style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <Text style={styles.dateLabel}>
                  {new Date(item.date).toLocaleDateString("en-US", { day: "numeric", month: "short" })}
                </Text>
                <Text style={styles.timeLabel}>
                  {new Date(`2000-01-01T${item.time}`).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </Text>
                <View style={styles.line} />
              </View>
              <View style={styles.card}>
                <Text style={styles.activityText}>{item.text}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="map-outline" size={64} color={colors.subtext} />
              <Text style={styles.emptyText}>No activities planned yet.</Text>
            </View>
          }
        />

        <View style={styles.inputWrapper}>
          <View style={styles.inputContainer}>
            <Text style={styles.sectionTitle}>Add New Activity</Text>
            <TextInput
              placeholder="What are we doing?"
              value={text}
              onChangeText={setText}
              style={styles.input}
              placeholderTextColor={colors.subtext}
            />
            <View style={styles.row}>
              <Pressable style={styles.dateInput} onPress={() => setPicker("date")}>
                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                <Text style={[styles.dateText, !date && { color: colors.subtext }]}>{date || "Date"}</Text>
              </Pressable>
              <Pressable style={styles.dateInput} onPress={() => setPicker("time")}>
                <Ionicons name="time-outline" size={20} color={colors.primary} />
                <Text style={[styles.dateText, !time && { color: colors.subtext }]}>{time || "Time"}</Text>
              </Pressable>
            </View>
            <Pressable style={styles.addBtn} onPress={addActivity}>
              <Ionicons name="add-circle" size={24} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.addBtnText}>Add Activity</Text>
            </Pressable>
          </View>
        </View>

        {picker && (
          Platform.OS === "ios" ? (
            <Modal transparent animationType="fade" visible={!!picker}>
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Select {picker === "date" ? "Date" : "Time"}</Text>
                  <DateTimePicker
                    value={new Date()}
                    mode={picker}
                    display="spinner"
                    themeVariant="light"
                    onChange={(_, d) => {
                      if (d) {
                        picker === "date"
                          ? setDate(d.toISOString().split("T")[0])
                          : setTime(d.toTimeString().slice(0, 5));
                      }
                    }}
                    style={{ height: 150, width: "100%" }}
                  />
                  <Pressable style={styles.closeBtn} onPress={() => setPicker(null)}>
                    <Text style={styles.closeBtnText}>Done</Text>
                  </Pressable>
                </View>
              </View>
            </Modal>
          ) : (
            <DateTimePicker
              value={new Date()}
              mode={picker}
              onChange={(_, d) => {
                if (d) {
                  picker === "date"
                    ? setDate(d.toISOString().split("T")[0])
                    : setTime(d.toTimeString().slice(0, 5));
                }
                setPicker(null);
              }}
            />
          )
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, flexDirection: "row", alignItems: "center", backgroundColor: colors.bg, zIndex: 1 },
  backBtn: { padding: 8, marginRight: 8 },
  headerTitle: { fontSize: 22, fontWeight: "bold", color: colors.text },
  
  timelineItem: { flexDirection: "row", marginBottom: 20 },
  timelineLeft: { width: 60, alignItems: "center", marginRight: 12 },
  dateLabel: { fontSize: 13, fontWeight: "bold", color: colors.primary },
  timeLabel: { fontSize: 12, color: colors.subtext, marginBottom: 4 },
  line: { flex: 1, width: 2, backgroundColor: colors.border, marginTop: 4, borderRadius: 1 },
  
  card: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 16,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  activityText: { fontSize: 16, color: colors.text, fontWeight: "500", lineHeight: 22 },

  emptyState: { alignItems: "center", justifyContent: "center", padding: 40, marginTop: 40 },
  emptyText: { color: colors.subtext, marginTop: 12, fontSize: 16 },

  inputWrapper: {
    backgroundColor: "transparent",
    // Removed absolute positioning to work with KeyboardAvoidingView
  },
  inputContainer: {
    backgroundColor: colors.card,
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
    paddingBottom: Platform.OS === "ios" ? 20 : 20, // Reduced padding since KAV handles safe area
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16, color: colors.text },
  input: {
    backgroundColor: colors.bg,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: "row", gap: 12, marginBottom: 16 },
  dateInput: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateText: { color: colors.text, fontSize: 15, fontWeight: "500" },
  addBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 24,
    width: "85%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16, color: colors.text },
  closeBtn: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: colors.primary,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  closeBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
