import { Stack } from "expo-router";

export default function UsersLayout() {
  return (
    <Stack 
      screenOptions={{
        headerTitleAlign:"center"
      }}
    >
      <Stack.Screen 
        name="index"
        options={{
          title:"Usuarios",
          headerShown:false
        }}
      />
      
      <Stack.Screen 
        name="create"
        options={{
          title:"Crear Usuario"
        }}
      />

    </Stack>
  );
}