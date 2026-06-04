import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Traductor() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  const convertir = () => {
    const num = parseInt(numero);

    if (isNaN(num) || num < 1 || num > 1000) {
      setResultado("Ingrese un número entre 1 y 1000");
      return;
    }

    setResultado(numeroALetras(num));
  };

  function numeroALetras(num) {
    const unidades = [
      "",
      "uno",
      "dos",
      "tres",
      "cuatro",
      "cinco",
      "seis",
      "siete",
      "ocho",
      "nueve",
    ];

    const especiales = {
      10: "diez",
      11: "once",
      12: "doce",
      13: "trece",
      14: "catorce",
      15: "quince",
      16: "dieciséis",
      17: "diecisiete",
      18: "dieciocho",
      19: "diecinueve",
      20: "veinte",
    };

    const decenas = [
      "",
      "",
      "veinte",
      "treinta",
      "cuarenta",
      "cincuenta",
      "sesenta",
      "setenta",
      "ochenta",
      "noventa",
    ];

    const centenas = [
      "",
      "ciento",
      "doscientos",
      "trescientos",
      "cuatrocientos",
      "quinientos",
      "seiscientos",
      "setecientos",
      "ochocientos",
      "novecientos",
    ];

    if (num === 1000) return "Mil";

    if (num === 100) return "Cien";

    if (num <= 20) {
      return especiales[num] || unidades[num];
    }

    if (num < 30) {
      return "Veinti" + unidad;
    }

    if (num < 100) {
      const d = Math.floor(num / 10);
      const u = num % 10;

      return u === 0 ? decenas[d] : `${decenas[d]} y ${unidades[u]}`;
    }

    const c = Math.floor(num / 100);
    const resto = num % 100;

    if (resto === 0) {
      return centenas[c];
    }

    return `${centenas[c]} ${numeroALetras(resto)}`;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Traductor de Números</Text>

      <TextInput
        style={styles.input}
        placeholder="Ingrese un número"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <TouchableOpacity style={styles.boton} onPress={convertir}>
        <Text style={styles.textoBoton}>Traducir</Text>
      </TouchableOpacity>

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 26,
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
  },

  textoBoton: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  resultado: {
    marginTop: 20,
    fontSize: 22,
    textAlign: "center",
  },
});
