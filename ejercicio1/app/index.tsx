import { styles } from "@/constants/styles";
import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function Home() {
  const [counter, setCounter] = useState(0);

  const sum = () => {
    setCounter(counter + 1);
  }

  const substract = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  }

  const reset = () => {
    setCounter(0);
  }

  return (
    <View
      style={styles.container}
    >
      <Text style={styles.title}>Home</Text>
      <Text style={styles.text}>Contador: {counter}</Text>

      <View style={styles.row}>
        <Button title="Sumar" onPress={sum} />
        <Button title="Restar" onPress={substract} />
        <Button title="Reset" onPress={reset} />
      </View>
    </View>
  );
}
