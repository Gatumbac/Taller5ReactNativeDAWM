import { homeStyles } from "@/constants/homeStyles";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

const Index = () => {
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
    <View style={homeStyles.container}>
      <Text style={homeStyles.counter}>{counter}</Text>
      <Text style={homeStyles.subtitle}>Contador</Text>

      <View style={homeStyles.buttons}>
        <Pressable style={homeStyles.primary} onPress={sum}>
          <Text style={homeStyles.primaryText}>Sumar</Text>
        </Pressable>

        <Pressable style={homeStyles.primary} onPress={substract}>
          <Text style={homeStyles.primaryText}>Restar</Text>
        </Pressable>
      </View>

      <Pressable style={homeStyles.secondary} onPress={reset}>
        <Text style={homeStyles.secondaryText}>Resetear</Text>
      </Pressable>
    </View>
  );
}

export default Index;