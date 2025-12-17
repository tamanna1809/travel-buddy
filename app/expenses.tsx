import { View, Text, TextInput, Pressable, FlatList, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, Alert, Modal, ActivityIndicator } from "react-native";
import { useContext, useState, useEffect } from "react";
import { TripContext } from "../context/TripContext";
import colors from "../constants/colors";
import { useRoute, useNavigation } from "@react-navigation/native";
import { v4 as uuidv4 } from "uuid";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

const CURRENCIES = ["INR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD"];

export default function Expenses() {
  const { trips, updateTrip } = useContext(TripContext);
  const navigation = useNavigation();
  const route = useRoute<any>();
  const trip = trips.find(t => t.id === route.params.tripId);

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  
  // Dashboard conversion state
  const [targetCurrency, setTargetCurrency] = useState("INR");
  const [exchangeRate, setExchangeRate] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Input currency state
  const [inputCurrency, setInputCurrency] = useState("INR");
  
  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [activeSelector, setActiveSelector] = useState<"dashboard" | "input">("dashboard");

  useEffect(() => {
    if (targetCurrency === "INR") {
      setExchangeRate(1);
      return;
    }
    fetchRate();
  }, [targetCurrency]);

  const fetchRate = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`https://api.exchangerate-api.com/v4/latest/INR`);
      const rate = res.data.rates[targetCurrency];
      setExchangeRate(rate);
    } catch (error) {
      Alert.alert("Error", "Could not fetch exchange rates.");
      setTargetCurrency("INR");
    } finally {
      setLoading(false);
    }
  };

  const convertToINR = async (amt: number, currency: string) => {
    if (currency === "INR") return amt;
    try {
      // Fetch base INR rates to get accurate conversion: 1 INR = X Currency -> 1 Currency = 1/X INR
      const res = await axios.get(`https://api.exchangerate-api.com/v4/latest/INR`);
      const rateToSame = res.data.rates[currency]; // e.g. 0.012 for USD
      return amt / rateToSame;
    } catch (error) {
      console.error("Conversion failed", error);
      return amt; // Fallback
    }
  };

  if (!trip) return null;

  const addExpense = async () => {
    if (!amount || !category) {
      Alert.alert("Missing Info", "Enter valid amount and category.");
      return;
    }

    let finalAmount = +amount;
    if (inputCurrency !== "INR") {
      finalAmount = await convertToINR(+amount, inputCurrency);
    }

    updateTrip(trip.id, {
      ...trip,
      expenses: [...trip.expenses, { id: uuidv4(), amount: finalAmount, category }],
    });

    setAmount(""); setCategory(""); setInputCurrency("INR");
  };

  const total = trip.expenses.reduce((s, e) => s + e.amount, 0);
  const convertedTotal = (total * exchangeRate).toFixed(2);

  const openCurrencyModal = (type: "dashboard" | "input") => {
    setActiveSelector(type);
    setModalVisible(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Expenses</Text>
        <Pressable style={styles.currencyBtn} onPress={() => openCurrencyModal("dashboard")}>
          <Text style={styles.currencyBtnText}>{targetCurrency}</Text>
          <Ionicons name="caret-down" size={12} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryLabel}>Total Spent ({targetCurrency})</Text>
        {loading ? (
          <ActivityIndicator size="small" color="#fff" style={{ marginTop: 10 }} />
        ) : (
          <Text style={styles.summaryAmount}>
            {targetCurrency === "INR" ? "₹" : targetCurrency} {convertedTotal}
          </Text>
        )}
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }}
      >
        <View style={styles.contentContainer}>
          <FlatList
            data={trip.expenses}
            keyExtractor={i => i.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 200 }}
            renderItem={({ item }) => (
              <View style={styles.expenseItem}>
                <View style={styles.iconBox}>
                  <Ionicons name="pricetag-outline" size={20} color={colors.primary} />
                </View>
                <Text style={styles.expenseCategory}>{item.category}</Text>
                <Text style={styles.expenseAmount}>- ₹{item.amount.toFixed(2)}</Text>
              </View>
            )}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No expenses recorded.</Text>
              </View>
            }
          />

          <View style={styles.inputContainer}>
            <Text style={styles.sectionTitle}>Add Expense</Text>
            <View style={styles.inputsColumn}>
              <TextInput
                placeholder="Category (e.g. Food)"
                value={category}
                onChangeText={setCategory}
                style={[styles.input, { marginBottom: 12 }]}
                placeholderTextColor={colors.subtext}
              />
              <View style={styles.amountInputWrapper}>
                <TextInput
                  placeholder="Amount"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  style={[styles.input, { flex: 1, marginBottom: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 }]}
                  placeholderTextColor={colors.subtext}
                />
                <Pressable 
                  style={styles.inputCurrencyBtn}
                  onPress={() => openCurrencyModal("input")}
                >
                  <Text style={styles.inputCurrencyText}>{inputCurrency}</Text>
                  <Ionicons name="caret-down" size={10} color={colors.text} />
                </Pressable>
              </View>
            </View>
            <Pressable style={styles.addBtn} onPress={addExpense}>
              <Text style={styles.addBtnText}>Add Expense</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>

      <Modal transparent visible={modalVisible} animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Select {activeSelector === "dashboard" ? "Display" : "Input"} Currency
            </Text>
            {CURRENCIES.map(curr => {
              const selected = activeSelector === "dashboard" ? targetCurrency === curr : inputCurrency === curr;
              return (
                <Pressable 
                  key={curr} 
                  style={[styles.currencyOption, selected && styles.activeOption]}
                  onPress={() => {
                    if (activeSelector === "dashboard") setTargetCurrency(curr);
                    else setInputCurrency(curr);
                    setModalVisible(false);
                  }}
                >
                  <Text style={[styles.currencyText, selected && styles.activeText]}>{curr}</Text>
                  {selected && <Ionicons name="checkmark" size={20} color="#fff" />}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  header: { padding: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#fff", position: "absolute", left: 0, right: 0, textAlign: "center", zIndex: -1 },
  
  currencyBtn: { flexDirection: "row", alignItems: "center", backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, gap: 4 },
  currencyBtnText: { color: "#fff", fontWeight: "bold", fontSize: 14 },

  summaryContainer: { alignItems: "center", paddingBottom: 32 },
  summaryLabel: { color: "rgba(255,255,255,0.8)", fontSize: 14, marginBottom: 4 },
  summaryAmount: { color: "#fff", fontSize: 40, fontWeight: "bold" },

  contentContainer: {
    flex: 1,
    backgroundColor: colors.bg,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",
    marginTop: -20,
  },

  expenseItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(37, 99, 235, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  expenseCategory: { flex: 1, fontSize: 16, fontWeight: "600", color: colors.text },
  expenseAmount: { fontSize: 16, fontWeight: "bold", color: colors.danger },

  emptyState: { alignItems: "center", padding: 40 },
  emptyText: { color: colors.subtext },

  inputContainer: {
    backgroundColor: colors.card,
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 12, color: colors.text },
  inputsColumn: { marginBottom: 16 },
  input: {
    backgroundColor: colors.bg,
    padding: 16,
    borderRadius: 12,
    fontSize: 16,
    color: colors.text,
  },
  amountInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  inputCurrencyBtn: {
    backgroundColor: "#F0F0F0",
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    justifyContent: "center",
    alignItems: "center",
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    height: "100%",
    flexDirection: "row",
    gap: 4,
  },
  inputCurrencyText: { fontSize: 13, fontWeight: "bold", color: colors.text },
  addBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  addBtnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
  modalContent: { backgroundColor: colors.card, width: "80%", borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16, color: colors.text, textAlign: "center" },
  currencyOption: { padding: 16, borderRadius: 12, marginBottom: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: colors.bg },
  activeOption: { backgroundColor: colors.primary },
  currencyText: { fontSize: 16, fontWeight: "bold", color: colors.text },
  activeText: { color: "#fff" },
});
