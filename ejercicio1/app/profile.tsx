import { profile } from "@/constants/profile";
import { styles } from "@/constants/styles";
import { Text, View } from "react-native";

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.text}>Nombre: {profile.name}</Text>
      <Text style={styles.text}>Edad: {profile.age}</Text>
      <Text style={styles.text}>Universidad: {profile.college}</Text>
      <Text style={styles.text}>Rol: {profile.role}</Text>
    </View>
  );
}

export default ProfileScreen;