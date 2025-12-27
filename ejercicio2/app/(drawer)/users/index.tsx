import { userStyles } from "@/constants/userStyles";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

const Users = () => {

  return (
    <View style={userStyles.container}>
      <Text style={userStyles.title}>Usuarios</Text>

      <Pressable style={userStyles.item} onPress={() => {router.push("/users")}}>
        <Ionicons name="list" size={22} color="#1B5E20" />
        <Text style={userStyles.text}>Lista de Usuarios</Text>
      </Pressable>

      <Pressable style={userStyles.item} onPress={() => {router.push("/users/create")}}>
        <Ionicons name="person-add" size={22} color="#1B5E20" />
        <Text style={userStyles.text}>Crear Usuario</Text>
      </Pressable>

    </View>
  );
}

export default Users;