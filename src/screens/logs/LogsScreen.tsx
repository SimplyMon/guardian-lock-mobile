import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { database, auth } from "../../utils/firebaseConfig";
import { ref, onValue, remove } from "firebase/database";
import { StatusBar } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import LogsStyle from "@/src/utils/style/LogsScreenComponents";

interface Log {
  id: string;
  name: string;
  method: string;
  timestamp: string;
}

const LogsScreen = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<Log[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [userRole, setUserRole] = useState<string>("");
  const [isBlocked, setIsBlocked] = useState<boolean>(false);
  const [userStatus, setUserStatus] = useState<string>("");

  useEffect(() => {
    const logsRef = ref(database, "logs");

    const unsubscribe = onValue(logsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const logsArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        // Sort logs by timestamp in descending order (newest first)
        logsArray.sort((a, b) => {
          const dateA = parseTimestamp(a.timestamp).getTime();
          const dateB = parseTimestamp(b.timestamp).getTime();
          return dateB - dateA; // Descending order (newest first)
        });

        console.log("Fetched Logs:", logsArray);
        setLogs(logsArray);
        setFilteredLogs(logsArray);
        cleanupOldLogs(data);
      } else {
        console.log("No logs found.");
        setLogs([]);
        setFilteredLogs([]);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const userRoleRef = ref(database, `users/${user.uid}/role`);
      onValue(userRoleRef, (snapshot) => {
        const role = snapshot.val();
        if (role) {
          setUserRole(role);
        } else {
          setUserRole("");
        }
      });

      const userBlockedRef = ref(database, `users/${user.uid}/isBlocked`);
      onValue(userBlockedRef, (snapshot) => {
        const isBlocked = snapshot.val();
        setIsBlocked(isBlocked || false);
      });

      // Check the user's status (pending, active, etc.)
      const userStatusRef = ref(database, `users/${user.uid}/status`);
      onValue(userStatusRef, (snapshot) => {
        const status = snapshot.val();
        setUserStatus(status || "active");
      });
    }
  }, []);

  // Cleanup logs older than 30 days
  const cleanupOldLogs = (logsData: Record<string, any>) => {
    const now = Date.now();
    const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;

    Object.keys(logsData).forEach((key) => {
      const logTimestamp = new Date(logsData[key].timestamp).getTime();
      if (logTimestamp < thirtyDaysAgo) {
        remove(ref(database, `logs/${key}`))
          .then(() => console.log(`Log ${key} deleted successfully`))
          .catch((error) => {
            console.error(`Error deleting log ${key}:`, error);
            Alert.alert("Error", `Failed to delete log ${key}`);
          });
      }
    });
  };

  const parseTimestamp = (timestamp: string): Date => {
    try {
      const [datePart, timePart] = timestamp.split(" ");
      if (!datePart || !timePart) {
        throw new Error("Invalid timestamp format.");
      }

      const [month, day, year] = datePart.split("/").map(Number);
      const [hourMinute, period] = timePart.split(" ");
      const [hour, minute] = hourMinute.split(":").map(Number);

      const fullYear = 2000 + year;

      let adjustedHour = hour;
      if (period === "PM" && adjustedHour !== 12) {
        adjustedHour += 12;
      } else if (period === "AM" && adjustedHour === 12) {
        adjustedHour = 0;
      }

      const date = new Date();
      date.setFullYear(fullYear);
      date.setMonth(month - 1);
      date.setDate(day);
      date.setHours(adjustedHour);
      date.setMinutes(minute);
      date.setSeconds(0);

      return date;
    } catch (error) {
      console.error("Error parsing timestamp:", error);
      return new Date();
    }
  };

  // Apply date filter based on the selected date
  const applyDateFilter = () => {
    if (selectedDate) {
      const filtered = logs.filter((log) => {
        const logDate = parseTimestamp(log.timestamp);
        return logDate.toDateString() === selectedDate.toDateString();
      });
      setFilteredLogs(filtered);
    } else {
      Alert.alert("Invalid Date", "Please select a date to filter logs.");
    }
  };

  // Reset filter to show all logs
  const resetFilter = () => {
    setSelectedDate(null);
    setFilteredLogs(logs);
  };

  // Render log item
  const renderItem = ({ item }: { item: Log }) => (
    <View style={LogsStyle.logItem}>
      <Text style={LogsStyle.logText}>
        {item.name} via {item.method} at {item.timestamp}
      </Text>
    </View>
  );

  return (
    <View style={LogsStyle.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Text style={LogsStyle.title}>Access Logs</Text>

      {isBlocked ? (
        <Text style={LogsStyle.accessDeniedText}>
          Your account is blocked. Please contact the head of the family for
          assistance.
        </Text>
      ) : userStatus === "pending" ? (
        <Text style={LogsStyle.accessDeniedText}>
          Your account is pending approval. Please wait for approval from the
          head of the family.
        </Text>
      ) : userRole !== "admin" && userRole !== "head_of_family" ? (
        <Text style={LogsStyle.accessDeniedText}>
          Access Denied: Only the head of the family or admin can view logs.
        </Text>
      ) : (
        <>
          <View style={LogsStyle.datePickerContainer}>
            <TouchableOpacity
              style={LogsStyle.datePickerButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={LogsStyle.datePickerText}>
                {selectedDate ? selectedDate.toDateString() : "Select a Date"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={LogsStyle.filterButton}
              onPress={applyDateFilter}
            >
              <Text style={LogsStyle.filterButtonText}>Apply</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={LogsStyle.resetButton}
              onPress={resetFilter}
            >
              <Text style={LogsStyle.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Date Picker */}
          {showDatePicker && (
            <DateTimePicker
              value={selectedDate || new Date()}
              mode="date"
              display="default"
              onChange={(event, date) => {
                setShowDatePicker(false);
                if (date) setSelectedDate(date);
              }}
            />
          )}

          {/* Logs List */}
          {filteredLogs.length === 0 ? (
            <Text style={LogsStyle.logText}>No logs found for this day.</Text>
          ) : (
            <FlatList
              data={filteredLogs}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
            />
          )}
        </>
      )}
    </View>
  );
};
//

export default LogsScreen;
