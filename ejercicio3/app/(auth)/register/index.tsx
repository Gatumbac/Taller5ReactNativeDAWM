import { authStyles } from "@/constants/authStyles";
import { useState } from "react";

import {
  Alert,
  Pressable,
  Text,
  TextInput,
  View
} from "react-native";

import { initDatabase, registerUser } from "@/db/database";
import { router } from "expo-router";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onRegister = async () => {
    const userValue = username.trim().toLocaleLowerCase();

    if (!userValue || !password) {
      Alert.alert("Error", "Complete todos los campos");
      return;
    }

    try {
      await initDatabase();
      await registerUser(userValue, password);

      Alert.alert("OK", "Usuario creado correctamente");
      router.replace("/(auth)/login");
    } catch (error) {
      console.error("ERROR REGISTER:", error);
      Alert.alert("Error al crear el usuario. Intente nuevamente");
    }
  }

  return (
    <View style={authStyles.container}>
      <Text style={authStyles.title}>Registro</Text>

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

      <Pressable style={authStyles.button} onPress={onRegister}>
        <Text style={authStyles.buttonText}>Registrar</Text>
      </Pressable>

      <Pressable style={authStyles.registerButton} onPress={() => {router.push("/(auth)/login")}}>
        <Text style={authStyles.registerText}>Login</Text>
      </Pressable>
    </View>
  )
}

export default Register;