import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome6 } from "@expo/vector-icons";

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>🧮 โปรแกรมคำนวณ</Text>
      <Text style={styles.subTitle}>เลือกเมนูที่ต้องการ</Text>

      <TouchableOpacity
        style={styles.cardButton}
        onPress={() => router.navigate("/square")}
      >
        <FontAwesome6 name="vector-square" size={28} color="#4f46e5" />
        <Text style={styles.cardText}>คำนวณพื้นที่สี่เหลี่ยม</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cardButton}
        onPress={() => router.navigate("/page3")}
      >
        <FontAwesome6 name="gauge-high" size={28} color="#4f46e5" />
        <Text style={styles.cardText}>คำนวณความเร็ว</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef2ff",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1e1b4b",
  },
  subTitle: {
    fontSize: 18,
    color: "#475569",
    marginBottom: 20,
  },
  cardButton: {
    width: "85%",
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  cardText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4338ca",
  },
});

