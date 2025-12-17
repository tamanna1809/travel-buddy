import { View, Text, TextInput, Pressable, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { useState, useContext } from "react";
import { TripContext } from "../context/TripContext";
import colors from "../constants/colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

export default function CreateTrip() {
  const { addTrip } = useContext(TripContext);
  const navigation = useNavigation<any>();

  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [picker, setPicker] = useState<"start" | "end" | null>(null);

  const createTrip = () => {
    if (!name.trim() || !startDate || !endDate) {
      Alert.alert("Missing Info", "Please fill in all fields.");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      Alert.alert("Invalid Dates", "End date cannot be before start date.");
      return;
    }

    addTrip({
      name,
      startDate,
      endDate,
      itinerary: [],
      expenses: [],
      images: [],
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>New Adventure</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.label}>Where to?</Text>
          <TextInput
            placeholder="e.g. Paris, Tokyo, etc."
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholderTextColor={colors.subtext}
          />

          <Text style={styles.label}>Dates</Text>
          <View style={styles.row}>
            <Pressable style={styles.dateInput} onPress={() => setPicker("start")}>
              <Ionicons name="calendar-outline" size={20} color={colors.primary} />
              <Text style={[styles.dateText, !startDate && { color: colors.subtext }]}>
                {startDate || "Start Date"}
              </Text>
            </Pressable>
            <Pressable style={styles.dateInput} onPress={() => setPicker("end")}>
              <Ionicons name="calendar-outline" size={20} color={colors.primary} />
              <Text style={[styles.dateText, !endDate && { color: colors.subtext }]}>
                {endDate || "End Date"}
              </Text>
            </Pressable>
          </View>

          {picker && (
            Platform.OS === "ios" ? (
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <DateTimePicker
                    value={new Date()}
                    mode="date"
                    display="spinner"
                    themeVariant="light"
                    onChange={(_, date) => {
                      if (date) {
                        const formatted = date.toISOString().split("T")[0];
                        picker === "start" ? setStartDate(formatted) : setEndDate(formatted);
                      }
                    }}
                    style={{ height: 120, width: "100%" }}
                  />
                  <Pressable style={styles.closeBtn} onPress={() => setPicker(null)}>
                    <Text style={styles.closeBtnText}>Done</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <DateTimePicker
                value={new Date()}
                mode="date"
                onChange={(_, date) => {
                  if (date) {
                    const formatted = date.toISOString().split("T")[0];
                    picker === "start" ? setStartDate(formatted) : setEndDate(formatted);
                  }
                  setPicker(null);
                }}
              />
            )
          )}

          <Pressable style={styles.btn} onPress={createTrip}>
            <Text style={styles.btnText}>Create Trip</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 16, flexDirection: "row", alignItems: "center" },
  backBtn: { padding: 8, marginRight: 8 },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: colors.text },
  content: { padding: 24, flex: 1 },
  label: { fontSize: 16, fontWeight: "600", color: colors.text, marginBottom: 8, marginTop: 16 },
  input: {
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
  },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  dateInput: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dateText: { fontSize: 16, color: colors.text },
  btn: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 40,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    width: "80%",
    alignItems: "center",
  },
  closeBtn: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  closeBtnText: { color: "#fff", fontWeight: "bold" },
});
