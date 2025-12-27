import { userStyles } from "@/constants/userStyles";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const Configuration = () => {
  
  const logout = async () => {
    await AsyncStorage.removeItem("auth_user");
    router.replace("/(auth)/login");
  }

  return (
    <View style={userStyles.container}>
      <Text style={userStyles.title}>Configuración</Text>

      <Pressable style={userStyles.item} onPress={() => {router.push("/configuration")}}>
        <Ionicons name="person-circle" size={22} color="#1B5E20" />
        <Text style={userStyles.text}>Perfil</Text>
      </Pressable>

      <Pressable style={userStyles.item} onPress={() => {router.push("/configuration/security")}}>
        <Ionicons name="lock-closed" size={22} color="#1B5E20" />
        <Text style={userStyles.text}>Seguridad</Text>
      </Pressable>

      <Pressable style={userStyles.logout} onPress={logout}>
        <Ionicons name="log-out-outline" size={22} color="#ffffff" />
        <Text style={userStyles.logoutText}>Cerrar Sesión</Text>
      </Pressable>

    </View>
  );
}

export default Configuration;