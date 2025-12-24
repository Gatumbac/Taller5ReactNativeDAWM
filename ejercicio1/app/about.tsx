import { styles } from "@/constants/styles";
import { Text, View } from "react-native";

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acerca de</Text>
      <Text style={styles.text}>
        Esta app practica navegacion por tabs y estructura por pantallas
      </Text>
      <Text style={styles.text}>
        Objetivo: entender como se organiza una app React Native.
      </Text>
    </View>
  );
}

export default AboutScreen;