import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";

export default function IMC() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcular() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    const imc = p / (a * a);

    let msg = "";

    if (imc < 18.5) msg = "Abaixo do peso";
    else if (imc < 24.9) msg = "Peso normal";
    else if (imc < 29.9) msg = "Sobrepeso";
    else msg = "Obesidade";

    setResultado(`IMC: ${imc.toFixed(2)} - ${msg}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Peso"
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <TextInput
        style={styles.input}
        placeholder="Altura (ex: 1.75)"
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <Button title="Calcular" onPress={calcular} />

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  titulo: { fontSize: 22, marginBottom: 20 },
  input: { borderWidth: 1, width: 200, marginBottom: 10, padding: 8 },
  resultado: { marginTop: 20, fontSize: 18 },
});