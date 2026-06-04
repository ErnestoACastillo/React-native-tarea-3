import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
export default function Home({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aplicacion con ReactNative</Text>
      <Image source={require("../assets/ernestojpg.jpg")} style={styles.foto} />

      <Text style={styles.nombre}>Ernesto Castillo Herrera</Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Sumadora")}
      >
        <Text style={styles.textoBoton}>Sumadora</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Traductor")}
      >
        <Text style={styles.textoBoton}>Traductor</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Tabla")}
      >
        <Text style={styles.textoBoton}>Tabla de Multiplicar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Experiencia")}
      >
        <Text style={styles.textoBoton}>Experiencia Personal</Text>
      </TouchableOpacity>

      <Text style={styles.correo}>Ernestoacastilloh@gmail.com</Text>
      <Image source={require("../assets/react.png")} style={styles.icon1} />
      <Text style={styles.matricula}>2022-1053</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },

  foto: {
    width: 150,
    height: 150,
    borderRadius: 35,
    marginBottom: 15,
  },

  icon1: {
    width: 75,
    height: 75,
    marginTop: 30,
    marginBottom: 0,
  },

  nombre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  matricula: {
    fontSize: 18,
    marginTop: 10,
    margin: 0,
    color: "black",
  },

  correo: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: "bold",
  },

  title: {
    color: "#2563EB",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  boton: {
    backgroundColor: "#2563EB",
    width: "90%",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,

    elevation: 5,
  },

  textoBoton: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});
