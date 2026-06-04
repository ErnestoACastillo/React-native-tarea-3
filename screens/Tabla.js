import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Tabla() {
  const [numero, setNumero] = useState("");
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    let resultados = [];

    for (let i = 1; i <= 13; i++) {
      resultados.push(`${numero} x ${i} = ${numero * i}`);
    }

    setTabla(resultados);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Tabla de Multiplicar</Text>

      <TextInput
        style={styles.input}
        placeholder="Ingrese un número"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <TouchableOpacity style={styles.boton} onPress={generarTabla}>
        <Text style={styles.textoBoton}>Generar Tabla</Text>
      </TouchableOpacity>

      {tabla.map((item, index) => (
        <Text key={index} style={styles.resultado}>
          {item}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  boton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },

  resultado: {
    fontSize: 18,
    marginBottom: 5,
  },
});
