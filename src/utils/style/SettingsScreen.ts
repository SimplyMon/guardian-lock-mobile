import { StyleSheet } from "react-native";

const SettingsStyle = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#121212",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 30,
  },
  profileIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  profileInfo: {
    alignItems: "center",
  },
  profileName: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
  },
  profileEmail: {
    fontSize: 16,
    color: "#bbb",
  },
  editButton: {
    marginTop: 10,
    padding: 10,
    paddingHorizontal: 26,
    backgroundColor: "#00CFFF",
    borderRadius: 20,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  editSection: {
    marginTop: 20,
  },
  input: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    color: "#121212",
    marginTop: 10,
  },
  emailInput: {
    backgroundColor: "#121212",
    color: "white",
    textAlign: "center",
  },
  emailNote: {
    marginTop: 5,
    fontSize: 12,
    color: "#bbb",
    textAlign: "center",
  },
  inputContainer: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#00CFFF",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 20,
    alignItems: "center",
  },
  logoutButton: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
    width: "80%",
    alignItems: "center",
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  // Access Denied Styles
  accessDeniedTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ff4d4d",
    textAlign: "center",
    marginBottom: 10,
  },
  accessDeniedMessage: {
    fontSize: 16,
    color: "#bbb",
    textAlign: "center",
    paddingHorizontal: 20,
    marginBottom: 80,
  },
});

export default SettingsStyle;
