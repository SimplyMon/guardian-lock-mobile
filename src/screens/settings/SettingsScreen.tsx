import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  StatusBar,
} from "react-native";
import { useAuth } from "../../hooks/useAuth";
import { updateProfile, User } from "firebase/auth";
import { ref, update, onValue } from "firebase/database";
import { database } from "../../utils/firebaseConfig";
import SettingsStyle from "@/src/utils/style/SettingsScreen";

const SettingsScreen: React.FC = () => {
  const { user, logout }: { user: User | null; logout: () => void } = useAuth();
  const [name, setName] = useState<string>(user?.displayName || "");
  const [email, setEmail] = useState<string>(user?.email || "");
  const [pin, setPin] = useState<string>(""); // State for the PIN
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [isBlocked, setIsBlocked] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setEmail(user.email || "");

      // Fetch the user's status from Firebase Realtime Database
      const userRef = ref(database, `users/${user.uid}`);
      onValue(userRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setIsBlocked(data.isBlocked || false);
          setIsPending(data.status === "pending");
          if (data.pin) setPin(data.pin);
        }
      });
    }
  }, [user]);

  const handleSaveProfile = () => {
    if (user) {
      const updates: { name?: string; pin?: string } = {};

      // Update the name in Firebase Authentication and Realtime Database
      if (name !== user.displayName) {
        updateProfile(user, { displayName: name })
          .then(() => {
            updates.name = name;
          })
          .catch((error) => {
            console.error(
              "Error updating Firebase Authentication profile:",
              error
            );
            Alert.alert("Error", "Failed to update your profile name.");
          });
      }

      // Save the PIN in Firebase Realtime Database
      if (pin.length !== 6) {
        Alert.alert("Invalid PIN", "PIN must be exactly 6 digits.");
        return;
      }
      updates.pin = pin;

      // Update Firebase Realtime Database
      const userRef = ref(database, `users/${user.uid}`);
      update(userRef, updates)
        .then(() => {
          Alert.alert("Success", "Your settings have been updated.");
        })
        .catch((error) => {
          console.error("Error updating profile in Realtime Database:", error);
          Alert.alert("Error", "Failed to update your settings.");
        });
    }
  };

  const handleLogout = () => {
    logout();
    Alert.alert("Logged Out", "You have successfully logged out.");
  };

  const toggleEdit = () => {
    setIsEditable(!isEditable);
  };

  // Show access denied message if the user is pending or blocked
  if (isBlocked || isPending) {
    return (
      <View style={SettingsStyle.container}>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Text style={SettingsStyle.accessDeniedTitle}>Access Denied</Text>
        <Text style={SettingsStyle.accessDeniedMessage}>
          {isBlocked
            ? "Your account is blocked. Please contact an head of the family for assistance."
            : " Your account is pending approval. Please wait for approval from the head of the family."}
        </Text>
        <View style={{ marginTop: 20, alignItems: "center" }}>
          <TouchableOpacity
            style={SettingsStyle.logoutButton}
            onPress={handleLogout}
          >
            <Text style={SettingsStyle.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={SettingsStyle.container}>
      {/* StatusBar setup */}
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Text style={SettingsStyle.title}>Settings</Text>

      <View style={SettingsStyle.profileSection}>
        <Image
          source={{
            uri:
              user?.photoURL ||
              "https://cdn.vectorstock.com/i/500p/66/13/default-avatar-profile-icon-social-media-user-vector-49816613.jpg",
          }}
          style={SettingsStyle.profileIcon}
        />
        <View style={SettingsStyle.profileInfo}>
          <Text style={SettingsStyle.profileName}>{name}</Text>
          <Text style={SettingsStyle.profileEmail}>{email}</Text>
        </View>
        <TouchableOpacity style={SettingsStyle.editButton} onPress={toggleEdit}>
          <Text style={SettingsStyle.editButtonText}>
            {isEditable ? "Cancel" : "Edit"}
          </Text>
        </TouchableOpacity>
      </View>

      {isEditable && (
        <View style={SettingsStyle.editSection}>
          <TextInput
            style={SettingsStyle.input}
            placeholder="Enter a Name"
            value={name}
            onChangeText={setName}
          />
          <View style={SettingsStyle.inputContainer}>
            <TextInput
              style={[SettingsStyle.input, SettingsStyle.emailInput]}
              placeholder="Email"
              value={email}
              editable={false}
            />
            <Text style={SettingsStyle.emailNote}>Email cannot be edited.</Text>
            <Text style={SettingsStyle.emailNote}>
              Ask the head of the family for a reset password.
            </Text>
          </View>

          {/* Personal PIN Input Field */}
          <Text style={SettingsStyle.emailNote}>PIN</Text>
          <TextInput
            style={SettingsStyle.input}
            placeholder="Enter a 6-digit Personal PIN"
            value={pin}
            onChangeText={setPin}
            maxLength={6}
            keyboardType="number-pad"
            secureTextEntry
          />

          <TouchableOpacity
            style={SettingsStyle.button}
            onPress={handleSaveProfile}
          >
            <Text style={SettingsStyle.buttonText}>Save Profile</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={SettingsStyle.footer}>
        <TouchableOpacity
          style={SettingsStyle.logoutButton}
          onPress={handleLogout}
        >
          <Text style={SettingsStyle.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;
