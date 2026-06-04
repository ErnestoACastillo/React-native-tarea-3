import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./screens/Home.js";
import Sumadora from "./screens/Sumadora.js";
import Traductor from "./screens/Traductor.js";
import Tabla from "./screens/Tabla.js";
import Experiencia from "./screens/Experiencia.js";
import sumar from "./screens/Sumadora.js";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Inicio" component={Home} />

        <Stack.Screen name="Sumadora" component={Sumadora} />

        <Stack.Screen name="Traductor" component={Traductor} />

        <Stack.Screen name="Tabla" component={Tabla} />

        <Stack.Screen name="Experiencia" component={Experiencia} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
