import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import HomeScreen from "../screens/HomeScreen";
import FamilyManagementScreen from "../screens/family/FamilyManagementScreen";
import LogsScreen from "../screens/logs/LogsScreen";
import SettingsScreen from "../screens/settings/SettingsScreen";
import { useAuth } from "../hooks/useAuth";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeTabs = () => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: string = "";

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "Family Management") {
            iconName = "people";
          } else if (route.name === "Logs") {
            iconName = "list";
          } else if (route.name === "Settings") {
            iconName = "settings";
          }

          return iconName ? (
            <Icon name={iconName} size={size} color={color} />
          ) : null;
        },
        tabBarStyle: { backgroundColor: "#121212" },
        tabBarLabelStyle: { color: "#fff" },
        headerStyle: {
          backgroundColor: "#121212",
          height: 70,
        },
        headerTintColor: "white",
        headerTitleAlign: "center",
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Home",
        }}
      />
      <Tab.Screen
        name="Family Management"
        component={FamilyManagementScreen}
        options={{
          title: "Manage Family",
        }}
      />
      <Tab.Screen
        name="Logs"
        component={LogsScreen}
        options={{
          title: "Logs",
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: "Settings",
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

const AppStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen
      name="LockControl"
      component={HomeTabs}
      options={{ title: "GUARDIAN LOCK" }}
    />
  </Stack.Navigator>
);

export default AppStack;
