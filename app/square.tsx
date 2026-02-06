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

export default function Square() {
  const router = useRouter();

  const [width, setWidth] = useState("");
  const [lenght, setLenght] = useState("");
  const [area, setArea] = useState(0);

  function calSquare() {
    const w = Number(width) || 0;
    const l = Number(lenght) || 0;
    setArea(w * l);
  }

  return (
    <View style={styles.body}>
      {/* ปุ่มนำทาง */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.navigate("..")}
        >
          <FontAwesome6 name="chevron-left" size={18} color="#fff" />
          <Text style={styles.navText}>กลับหน้าแรก</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.navigate("/page3")}
        >
          <Text style={styles.navText}>หน้า 3</Text>
          <FontAwesome6 name="angle-right" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>📐 คำนวณพื้นที่สี่เหลี่ยม</Text>

        {/* การ์ดผลลัพธ์ */}
        <View style={styles.resultCard}>
          <Text style={styles.resultText}>
            พื้นที่ = {area} ตร.ซม.
          </Text>
          <Text style={styles.subText}>
            {width || 0} × {lenght || 0} ซม.
          </Text>
        </View>

        <TextInput
          value={width}
          onChangeText={setWidth}
          keyboardType="numeric"
          style={styles.input}
          placeholder="ความกว้าง (ซม.)"
        />

        <TextInput
          value={lenght}
          onChangeText={setLenght}
          keyboardType="numeric"
          style={styles.input}
          placeholder="ความยาว (ซม.)"
        />

        <TouchableOpacity style={styles.button} onPress={calSquare}>
          <Text style={styles.buttonText}>คำนวณพื้นที่</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: "#eef2ff", // เหมือนหน้า Speed
    paddingTop: 40,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#6366f1",
    padding: 12,
    borderRadius: 12,
    gap: 8,
    width: "42%",
    justifyContent: "center",
  },
  navText: {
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
  subText: {
    marginTop: 6,
    fontSize: 16,
    color: "#64748b",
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
