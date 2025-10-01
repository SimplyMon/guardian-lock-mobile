import { StyleSheet } from "react-native";

const ModalStyle = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)", // Darkened the overlay for better contrast
  },
  card: {
    width: "80%",
    padding: 20,
    backgroundColor: "#222", // Dark background to match the theme
    borderRadius: 10,
    position: "relative",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff", // Ensuring the title is visible on dark backgrounds
  },
  cardText: {
    fontSize: 16,
    marginBottom: 5,
    color: "#ccc", // Light color for text on dark background
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    color: "#fff", // Ensures close button is visible on dark background
    fontSize: 24,
    fontWeight: "bold",
  },
  deleteButton: {
    backgroundColor: "#e74c3c", // Red color for delete action
    padding: 10,
    borderRadius: 5,
    marginTop: 20, // Space between text and button
  },
  deleteButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16, // Adjusted size for better readability
  },
  picker: {
    height: 50,
    width: "100%",
    borderWidth: 1,
    borderColor: "#444", // Darker border to match the theme
    borderRadius: 5,
    marginTop: 10,
    color: "#fff", // Ensuring the picker text is visible
    backgroundColor: "#333", // Darker background for the picker
  },
});

export default ModalStyle;
