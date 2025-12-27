import { homeStyles } from "@/constants/homeStyles";
import { styles } from "@/constants/styles";
import { Text, View } from "react-native";


const Settings = () => {
  return (
    <View style={homeStyles.container}>
      <Text style={styles.title}>Configuraciones Adicionales de la App</Text>
    </View>
  );
};

export default Settings;