import React, { useState, useEffect } from "react";
import {
  TextInput,
  Button,
  Alert,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { auth, database } from "../../utils/firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set, get } from "firebase/database";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/types";
import RegisterStyle from "@/src/utils/style/RegisterScreenComponents";

type RegisterScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Signup"
>;

interface RegisterScreenProps {
  navigation: RegisterScreenNavigationProp;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  // i set to member as default hehe
  const role = "member";

  // Set navigation options (header styles)
  useEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: "#121212",
        height: 70,
      },
      headerTintColor: "white",
      headerTitleAlign: "center",
    });
  }, [navigation]);

  const handleRegister = async () => {
    if (!email || !password || !name || !phoneNumber) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const userId = userCredential.user.uid;

      // Get the last registered user_id for incrementing
      const lastUserIdRef = ref(database, "lastUserId");
      const lastUserIdSnapshot = await get(lastUserIdRef);

      let newUserId = 1;
      if (lastUserIdSnapshot.exists()) {
        const lastUserId = lastUserIdSnapshot.val();
        console.log("Last User ID from DB:", lastUserId);

        if (typeof lastUserId === "number") {
          newUserId = lastUserId + 1;
        } else {
          throw new Error("Invalid lastUserId value in the database.");
        }
      }

      // Get current date for registration_date
      const registrationDate = new Date().toISOString();

      // Store the new user data in Firebase
      await set(ref(database, `users/${userId}`), {
        email,
        role, // Default to "member"
        status: "pending",
        isBlocked: false,
        name,
        phone_number: phoneNumber,
        registration_date: registrationDate,
        user_id: newUserId,
      });

      // Update the lastUserId for the next user
      await set(lastUserIdRef, newUserId);

      Alert.alert(
        "Success",
        "Registration successful! Please wait for approval."
      );
      setLoading(false);
    } catch (error) {
      setLoading(false);

      if (error instanceof Error) {
        Alert.alert("Error", error.message);
        console.error("Error registering user:", error.message);
      } else {
        Alert.alert("Error", "An unknown error occurred.");
        console.error("Error registering user:", error);
      }
    }
  };

  return (
    <View style={RegisterStyle.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Text style={RegisterStyle.title}>Register</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor="#888"
        autoCapitalize="none"
        keyboardType="email-address"
        style={RegisterStyle.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#888"
        autoCapitalize="none"
        secureTextEntry
        style={RegisterStyle.input}
      />
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        placeholderTextColor="#888"
        style={RegisterStyle.input}
      />
      <TextInput
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        placeholder="Phone Number"
        placeholderTextColor="#888"
        keyboardType="phone-pad"
        style={RegisterStyle.input}
      />

      <TouchableOpacity
        style={RegisterStyle.registerButton}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={RegisterStyle.registerButtonText}>
          {loading ? "Registering..." : "Register"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={RegisterStyle.signupText}>
          Already have an account? Sign In
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterScreen;
