import { styles } from "@/constants/styles";
import { Button, Text, View } from "react-native";

const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ajustes</Text>
      <Text style={styles.text}>
        Todos los ajustes de la app en un solo lugar
      </Text>
      <Button title="Salir" onPress={() => {alert("Saliendo...")}} />
    </View>
  );
}

export default SettingsScreen;