import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24, 
    backgroundColor: "#F9FAFB"
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 24,
    textAlign: "center"
  },

  input: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0"
  },

  button: {
    backgroundColor: "#00C853",
    padding: 16,
    borderRadius: 12,
    marginTop:  12
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center"
  },

  registerButton: {
    marginTop: 20,
    alignItems: "center",
  },
  
  registerText: {
    color: "#1B5E20",
    fontSize: 16,
  },
});