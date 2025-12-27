import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DrawerContentScrollView,
  DrawerItemList
} from "@react-navigation/drawer";
import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

const DrawerLayout = () => {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const checkAuth =  async () => {
      const user = await AsyncStorage.getItem("auth_user");

      if (!user) {
        router.replace("/(auth)/login");
        return;
      }

      setChecked(true);
    };

    checkAuth();
  }, [])

  const logout = async () => {
    await AsyncStorage.removeItem("auth_user");
    router.replace("/(auth)/login");
  }

  if (!checked) {
    return null;
  }
  
  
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

      drawerContent={(props) => (
        <DrawerContentScrollView {...props}>
          <DrawerItemList {...props} />
          <View style={{
            marginTop:20,
            borderTopWidth:1,
            borderTopColor:"#E0E0E0",
            paddingTop:12,
            paddingHorizontal:16
          }}>
            <Pressable
              onPress={logout}
              style={{
                flexDirection:"row",
                alignItems:"center"
              }}
            >
              <Ionicons
                name="log-out-outline"
                size={20}
                color="#C82828"
                style={{marginRight:12}}
              />
              <Text style={{
                fontSize:15,
                color:"#C62828",
                fontWeight:"500"
              }}
              >
                Cerrar Sesión
              </Text>
            </Pressable>
          </View>
        </DrawerContentScrollView>
      )}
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