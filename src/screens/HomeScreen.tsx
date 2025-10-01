import React, { useState, useEffect } from "react";
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  Alert,
  StatusBar,
} from "react-native";
import { useAuth } from "../hooks/useAuth";
import { useLayoutEffect } from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../navigation/types";
import { ref, set, onValue, off, push } from "firebase/database";
import { database } from "../utils/firebaseConfig";
import lockIcon from "../assets/locked.png";
import unlockIcon from "../assets/unlocked.png";
import HomeStyle from "../utils/style/HomeScreenComponents";

type LockControlProps = {
  navigation: StackNavigationProp<RootStackParamList, "Home">;
};

const LockControl: React.FC<LockControlProps> = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [isLocked, setIsLocked] = useState(true);
  const [buttonText, setButtonText] = useState("Lock");
  const [loading, setLoading] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      const userRef = ref(database, `users/${user.uid}`);

      // Fetch the name from the database
      onValue(userRef, (snapshot) => {
        const userData = snapshot.val();
        if (userData?.name) {
          setName(userData.name);
        }

        // Check account status
        if (userData?.status === "pending" || userData?.isBlocked) {
          setAccessDenied(true);
        } else {
          setAccessDenied(false);
        }
      });
    }
  }, [user]);

  useEffect(() => {
    const lockStatusRef = ref(database, "lock_status");

    const unsubscribe = onValue(lockStatusRef, (snapshot) => {
      const lockStatus = snapshot.val();
      setIsLocked(lockStatus === "locked");
      setButtonText(lockStatus === "locked" ? "Unlock" : "Lock");
    });

    return () => off(lockStatusRef, "value", unsubscribe);
  }, []);

  const updateLockStatus = async (status: string) => {
    setLoading(true);
    try {
      await set(ref(database, "lock_status"), status);
      setIsLocked(status === "locked");
      // set the lock status in realtime databse
      setButtonText(status === "locked" ? "Unlock" : "Lock");
      console.log(`Door ${status}`);
    } catch (error) {
      Alert.alert("Error", `Failed to ${status} the door.`);
      console.error(`Error ${status} the door: `, error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLock = async () => {
    const newStatus = isLocked ? "unlocked" : "locked";
    await updateLockStatus(newStatus);

    if (newStatus === "unlocked") {
      // Set a timeout to lock the door after 5 seconds
      setTimeout(async () => {
        await updateLockStatus("locked");
      }, 5000); // 5 seconds
    }

    if (user) {
      const logRef = ref(database, "logs");

      // Get current date and format the timestamp
      const now = new Date();
      const month = (now.getMonth() + 1).toString().padStart(2, "0");
      const day = now.getDate().toString().padStart(2, "0");
      const year = now.getFullYear().toString().slice(-2);
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;

      const formattedTimestamp = `${month}/${day}/${year} ${hours}:${minutes} ${ampm}`;

      const newLog = {
        name: user.displayName || user.email,
        method: "App",
        timestamp: formattedTimestamp,
      };

      try {
        await set(ref(database, `logs/${Date.now()}`), newLog);
        console.log("Log entry added to Firebase:", newLog);
      } catch (error) {
        console.error("Error adding log entry:", error);
      }
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: "#121212",
        height: 70,
      },
      headerTintColor: "#fff",
      headerTitleStyle: {
        fontSize: 22,
        fontWeight: "bold",
      },
    });
  }, [navigation]);

  if (accessDenied) {
    return (
      <View style={HomeStyle.container}>
        {/* StatusBar setup */}
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Text style={HomeStyle.accessDeniedText}>
          Access Denied: Your account is either pending approval or blocked.
          Contact the head of the family
        </Text>
      </View>
    );
  }

  return (
    <View style={HomeStyle.container}>
      {/* StatusBar setup */}
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Text style={HomeStyle.title}>Guardian Lock Sentinel</Text>
      {user ? (
        <Text style={HomeStyle.userText}>
          Hello, {name || user.displayName || user.email}
        </Text>
      ) : (
        <Text style={HomeStyle.userText}>Hello, Guest</Text>
      )}

      <TouchableOpacity
        onPress={toggleLock}
        style={HomeStyle.lockContainer}
        disabled={loading}
      >
        <Image
          source={isLocked ? lockIcon : unlockIcon}
          style={HomeStyle.lockImage}
        />
        <Text style={HomeStyle.lockStatus}>
          {isLocked ? "Locked" : "Unlocked"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LockControl;
