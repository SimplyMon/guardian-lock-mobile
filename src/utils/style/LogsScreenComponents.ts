import { StyleSheet } from "react-native";

const LogsStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 16,
  },
  listContainer: {
    paddingBottom: 16,
  },
  logItem: {
    backgroundColor: "#1E1E1E",
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
  },
  logText: {
    color: "#FFF",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 16,
  },
  datePickerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  datePickerButton: {
    backgroundColor: "#1E1E1E",
    padding: 10,
    borderRadius: 8,
    flex: 2,
    marginHorizontal: 5,
  },
  datePickerText: {
    color: "#FFF",
    textAlign: "center",
  },
  filterButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  filterButtonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
  },
  resetButton: {
    backgroundColor: "#FF6347",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  resetButtonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
  },
  noRecordText: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 16,
    marginTop: 20,
  },

  accessDeniedText: {
    color: "#e74c3c",
    fontSize: 18,
    textAlign: "center",
    marginTop: 20,
  },
});

export default LogsStyle;
