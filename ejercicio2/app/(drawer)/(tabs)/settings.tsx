import { homeStyles } from "@/constants/homeStyles";
import { styles } from "@/constants/styles";
import { Button, Text, View } from "react-native";


const Settings = () => {
  return (
    <View style={homeStyles.container}>
      <Text style={styles.title}>Configuraciones Adicionales</Text>
      <Button title="Cerrar Sesión" onPress={() => alert("Cerrando Sesión")}/>
    </View>
  );
};

export default Settings;