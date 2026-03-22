import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { useState } from 'react';

export default function Login() {
  const [idade, setIdade] = useState('');
  const [resultadoIdade, setResultadoIdade] = useState('');

  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultadoIMC, setResultadoIMC] = useState('');

  function verificarIdade() {
    const idadeNumero = parseInt(idade);

    if (!idade || isNaN(idadeNumero)) {
      setResultadoIdade('Digite uma idade válida');
      return;
    }

    setResultadoIdade(
      idadeNumero >= 18 ? 'Maior de idade' : 'Menor de idade'
    );
  }

  function calcularIMC() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    if (!peso || !altura || isNaN(p) || isNaN(a) || a === 0) {
      setResultadoIMC('Digite valores válidos');
      return;
    }

    const imc = p / (a * a);

    let classificacao = '';

    if (imc < 18.5) classificacao = 'Abaixo do peso';
    else if (imc < 25) classificacao = 'Peso normal';
    else if (imc < 30) classificacao = 'Sobrepeso';
    else classificacao = 'Obesidade';

    setResultadoIMC(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Exercícios</Text>

      {/* IDADE */}
      <Text style={styles.subtitulo}>Digite sua idade:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />
      <Button title="Verificar idade" onPress={verificarIdade} />
      <Text style={styles.resultado}>{resultadoIdade}</Text>

      {/* IMC */}
      <Text style={styles.subtitulo}>Peso (kg):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={peso}
        onChangeText={setPeso}
      />

      <Text style={styles.subtitulo}>Altura (m):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={altura}
        onChangeText={setAltura}
      />

      <Button title="Calcular IMC" onPress={calcularIMC} />
      <Text style={styles.resultado}>{resultadoIMC}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitulo: {
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    marginVertical: 5,
    padding: 8,
    borderRadius: 5,
  },
  resultado: {
    marginVertical: 10,
    fontWeight: 'bold',
  },
});