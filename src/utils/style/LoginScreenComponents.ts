import { StyleSheet } from "react-native";

const LoginStyle = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#121212",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 40,
    textTransform: "uppercase",
  },
  input: {
    width: "100%",
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#333",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#444",
    color: "#fff",
    fontSize: 16,
  },
  error: {
    color: "red",
    marginBottom: 20,
    fontSize: 14,
    textAlign: "center",
  },
  loginButton: {
    width: "100%",
    backgroundColor: "#00CFFF",
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    marginBottom: 20,
    elevation: 4, 
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  signupText: {
    color: "#1E88E5",
    fontSize: 16,
    textAlign: "center",
    textDecorationLine: "underline",
  },
});

export default LoginStyle;
