import { styles } from "@/constants/styles";
import { Text, View } from "react-native";

interface UserInfoProps {
  name: string,
  role: string
}

const UserInfo = ({name, role}: UserInfoProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.text}>Nombre: {name}</Text>
      <Text style={styles.text}>Rol: {role}</Text>
    </View>
  );
};

export default UserInfo;