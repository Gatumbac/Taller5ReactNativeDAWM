import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

const DrawerLayout = () => {
  return (
    <Drawer
      screenOptions={{
        drawerType:"slide",
        overlayColor:"rgba(0,0,0,0.2)",
        headerTitleAlign:"center",
        drawerActiveTintColor:"#1B5E20",
        drawerLabelStyle:{
          fontSize:15,
          fontWeight:"500"
        }
      }}
    >
      <Drawer.Screen 
        name="(tabs)" 
        options={{
          title:"Inicio",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          )
        }} 
      />

      <Drawer.Screen 
        name="users" 
        options={{
          title:"Usuarios",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          )
        }} 
      />

      <Drawer.Screen 
        name="configuration" 
        options={{
          title:"Configuración",
          drawerIcon: ({ color, size }) => (
            <Ionicons name="lock-closed" size={size} color={color} />
          )
        }} 
      />
    </Drawer>
  );
};

export default DrawerLayout;