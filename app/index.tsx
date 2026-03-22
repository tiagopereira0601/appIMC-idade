import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/idade")}
      >
        <Text style={styles.texto}>VERIFICAR IDADE</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("/imc")}
      >
        <Text style={styles.texto}>CALCULAR IMC</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "#000",
  },
  botao: {
    backgroundColor: "#2E86C1",
    padding: 15,
    width: 250,
    borderRadius: 8,
  },
  texto: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
});