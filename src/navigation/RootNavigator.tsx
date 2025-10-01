// src/navigation/RootNavigator.tsx
import React from "react";
import { useAuth } from "../hooks/useAuth";
import AuthStack from "./AuthStack";
import AppStack from "./AppStack";

const RootNavigator = () => {
  const { user } = useAuth();
  return user ? <AppStack /> : <AuthStack />;
};

export default RootNavigator;
