import { StyleSheet } from "react-native";

const FamilyStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginVertical: 15,
  },
  memberItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#333",
    borderRadius: 10,
    marginBottom: 10,
  },
  memberText: {
    color: "#fff",
    fontSize: 16,
    alignSelf: "center",
  },
  blockButton: {
    backgroundColor: "#e74c3c",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  pendingActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  approveButton: {
    backgroundColor: "#27ae60",
  },
  rejectButton: {
    backgroundColor: "#e74c3c",
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
  },
  accessDeniedText: {
    color: "#e74c3c",
    fontSize: 18,
    textAlign: "center",
  },
  // Add the missing actionText style
  actionText: {
    color: "#fff", // Adjust this color based on your design needs
    fontSize: 14, // Adjust size based on your design
    textAlign: "center",
  },
});

export default FamilyStyle;
