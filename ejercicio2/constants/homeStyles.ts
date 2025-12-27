import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB"
  },

  title: {
    fontSize: 26,
    marginBottom: 12
  },

  text: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: "center"
  },

  row: {
    flexDirection: "row",
    gap: 12
  },

  counter: {
    fontSize: 64,
    fontWeight: "700",
    color: "#1B5E20"
  },

  subtitle: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 32
  },

  buttons: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16
  },

  primary: {
    backgroundColor: "#00C853",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14
  },

  primaryText: {
    color: "#fff",
    fontWeight: "600"
  },

  secondary: {
    borderWidth: 1,
    borderColor: "#00C853",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14
  },

  secondaryText: {
    color: "#00C853",
    fontWeight: "600"
  }

});