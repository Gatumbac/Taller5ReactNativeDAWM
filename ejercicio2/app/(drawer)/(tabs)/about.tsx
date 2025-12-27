import { homeStyles } from "@/constants/homeStyles";
import { styles } from "@/constants/styles";
import { Text, View } from "react-native";

const About = () => {
  return (
    <View style={homeStyles.container}>
      <Text style={styles.text}>Esta app practica navegacion por tabs y estructura por pantallas</Text>
      <Text style={styles.text}>Objetivo: Entender como se organiza una app en React Native</Text>
    </View>
  );
};

export default About;