// src/types.ts
export type RootStackParamList = {
  setOptions(arg0: {
    headerStyle: { backgroundColor: string; height: number };
    headerTintColor: string;
    headerTitleStyle: { fontSize: number; fontWeight: string };
  }): unknown;
  Login: undefined;
  Signup: undefined;
  Home: undefined;
  LockControlScreen: undefined;
};

// Define the navigation prop type for Home screen
import { StackNavigationProp } from "@react-navigation/stack";

export type HomeScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Home"
>;
