import { userStyles } from "@/constants/userStyles";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const Configuration = () => {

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

    </View>
  );
}

export default Configuration;