import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function SpeedCalculator() {
  const router = useRouter();

  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [speed, setSpeed] = useState("");

  function calSpeed() {
    const d = parseFloat(distance) || 0;
    const t = parseFloat(time) || 0;

    if (t === 0) {
      setSpeed("0");
      return;
    }

    const result = d / t;
    setSpeed(result.toFixed(2));
  }

  return (
    <View style={styles.body}>
      {/* ปุ่มกลับ */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.navigate("..")}
      >
        <FontAwesome6 name="chevron-left" size={18} color="#fff" />
        <Text style={styles.backText}>กลับหน้าแรก</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        <Text style={styles.title}>🚗 คำนวณความเร็ว</Text>

        {/* การ์ดแสดงผล */}
        <View style={styles.resultCard}>
          <Text style={styles.resultText}>
            ความเร็ว = {speed || 0} km/h
          </Text>
        </View>

        {/* ระยะทาง */}
        <TextInput
          value={distance}
          onChangeText={setDistance}
          keyboardType="numeric"
          style={styles.input}
          placeholder="ระยะทาง (กิโลเมตร)"
        />

        {/* เวลา */}
        <TextInput
          value={time}
          onChangeText={setTime}
          keyboardType="numeric"
          style={styles.input}
          placeholder="เวลา (ชั่วโมง)"
        />

        <TouchableOpacity style={styles.button} onPress={calSpeed}>
          <Text style={styles.buttonText}>คำนวณความเร็ว</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#eef2ff",
    paddingTop: 40,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#6366f1",
    padding: 12,
    borderRadius: 12,
    margin: 15,
    width: 160,
    gap: 8,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  container: {
    flex: 1,
    alignItems: "center",
    gap: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1e1b4b",
  },
  resultCard: {
    backgroundColor: "#fff",
    width: "85%",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  resultText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#4338ca",
  },
  input: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#c7d2fe",
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 16,
    borderRadius: 18,
    width: "60%",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
