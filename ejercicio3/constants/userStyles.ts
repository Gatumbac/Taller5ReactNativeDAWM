import { StyleSheet } from "react-native";

export const userStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#F9FAFB"
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    color: "#1B5E20"
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    gap: 12,
    elevation: 2
  },

  text: {
    fontSize: 16,
    fontWeight: "500"
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#C82828",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    gap: 12,
    elevation: 2
  },
  
  logoutText: {
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
  },
});