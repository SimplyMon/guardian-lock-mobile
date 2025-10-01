import React, { useState, useEffect } from "react";
import {
  TextInput,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { auth } from "../../utils/firebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/types";
import LoginStyle from "@/src/utils/style/LoginScreenComponents";

type LoginScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Login"
>;

interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // error messgae
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleLogin = () => {
    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        switch (errorCode) {
          case "auth/invalid-email":
            setErrorMessage("The email address is need formatted.");
            break;
          case "auth/user-not-found":
            setErrorMessage("No user found with this email.");
            break;
          case "auth/wrong-password":
            setErrorMessage("The password is incorrect.");
            break;
          default:
            setErrorMessage(
              "Login failed. Please check your email or password and try again."
            );
            break;
        }
      });
  };

  return (
    <View style={LoginStyle.container}>
      {/* StatusBar setup */}
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Text style={LoginStyle.title}>Login</Text>

      {/* Input Fields */}
      <TextInput
        style={LoginStyle.input}
        placeholder="Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={LoginStyle.input}
        placeholder="Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        secureTextEntry
      />

      {/* Error message */}
      {errorMessage ? (
        <Text style={LoginStyle.error}>{errorMessage}</Text>
      ) : null}

      {/* Login Button */}
      <TouchableOpacity style={LoginStyle.loginButton} onPress={handleLogin}>
        <Text style={LoginStyle.loginButtonText}>Login</Text>
      </TouchableOpacity>

      {/* Sign-Up Button */}
      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={LoginStyle.signupText}>
          Don't have an account? Sign Up
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
