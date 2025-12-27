import { Stack } from "expo-router";

export default function ConfigurationLayout() {
  return (
    <Stack 
      screenOptions={{
        headerTitleAlign:"center"
      }}
    >
      <Stack.Screen 
        name="index"
        options={{
          title:"Configuración",
          headerShown:false
        }}
      />
      
      <Stack.Screen 
        name="security"
        options={{
          title:"Seguridad"
        }}
      />

    </Stack>
  );
}