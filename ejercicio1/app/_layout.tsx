import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTitleAlign: "center",
        tabBarActiveTintColor: "#2E7D32",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: {
          backgroundColor: "#E8F5E9",
          height: 60,
          paddingBottom: 6
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600"
        }
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          )  
        }} 
      />

      <Tabs.Screen 
        name="about" 
        options={{
          title: 'Acerca',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color={color} />
          )  
        }} 
      />
      
      <Tabs.Screen 
        name="profile" 
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          )  
        }} 
      />

      <Tabs.Screen 
        name="settings" 
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          )  
        }} 
      />

    </Tabs>
  );
}
