import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Idade() {
  const [idade, setIdade] = useState("");
  const [resultado, setResultado] = useState("");
  const router = useRouter();

  function verificar() {
    const num = Number(idade);

    if (!num) {
      setResultado("Digite uma idade válida");
      return;
    }

    if (num >= 18) {
      setResultado("Você é maior de idade");
    } else {
      setResultado("Você é menor de idade");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Verificador de Idade</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />

      <Button title="Verificar" onPress={verificar} />

      <Text style={styles.resultado}>{resultado}</Text>

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    width: 200,
    marginBottom: 10,
    padding: 8,
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
  },
});