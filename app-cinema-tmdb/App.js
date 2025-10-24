// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import BuscarFilmesPage from "./src/screens/BuscarFilmesPage";
import DetalhesFilmePage from "./src/screens/DetalhesFilmePage";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Buscar" component={BuscarFilmesPage} />
        <Stack.Screen name="Detalhes" component={DetalhesFilmePage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
