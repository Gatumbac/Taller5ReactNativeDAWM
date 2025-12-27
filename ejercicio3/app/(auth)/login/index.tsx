import { authStyles } from "@/constants/authStyles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";

import {
  Alert,
  Pressable,
  Text,
  TextInput,
  View
} from "react-native";

import { getUserByCredentials, initDatabase } from "@/db/database";
import { router } from "expo-router";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [intentos, setIntentos] = useState(0);

  const onLogin = async () => {
    if (intentos > 3) {
      Alert.alert("Oopss!", "Se el límite máximo de intentos. Intente de nuevo en 12 horas.");
      return;
    }

    const userValue = username.trim().toLocaleLowerCase();

    if (!userValue || !password) {
      Alert.alert("Error", "Complete todos los campos");
      return;
    }

    try {
      await initDatabase();
      const user = await getUserByCredentials(userValue, password);

      if(user) {
        await AsyncStorage.setItem("auth_user", user.id.toString());
        router.replace("/(drawer)/(tabs)");
      } else {
        setIntentos(intentos + 1);
        const resta = 3 - intentos;
        Alert.alert("Error", `Credenciales incorrectas - ${resta} intentos restantes`);
      }
    } catch (error) {
      Alert.alert("Error", "Error al validar al usuario");
    }
  }

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Inicio de Sesión</Text>

      <TextInput
        style={authStyles.input}
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={authStyles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable style={authStyles.button} onPress={onLogin}>
        <Text style={authStyles.buttonText}>Ingresar</Text>
      </Pressable>

      <Pressable style={authStyles.registerButton} onPress={() => {router.push("/(auth)/register")}}>
        <Text style={authStyles.registerText}>Crear Cuenta</Text>
      </Pressable>
    </View>
  )
}

export default Login;