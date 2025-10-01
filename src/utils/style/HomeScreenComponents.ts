import { StyleSheet } from "react-native";

const HomeStyle = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 40,
    letterSpacing: 2,
  },
  userText: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 20,
    fontWeight: "bold",
  },
  lockContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  lockImage: {
    width: 250,
    height: 250,
    borderRadius: 120,
    borderWidth: 5,
    borderColor: "#00CFFF",
    marginBottom: 10,
  },
  lockStatus: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },

  accessDeniedText: {
    color: "#e74c3c",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
});

export default HomeStyle;
